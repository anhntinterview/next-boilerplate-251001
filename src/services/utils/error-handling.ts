import { NextRequest, NextResponse } from "next/server";

type ErrorHandler = (
  error: NonNullable<unknown>,
  next: ErrorHandler,
) => Promise<HandledError>;

export class UserMessageError extends Error {
  type: string;
  constructor(type: "Validation" | "Permissions", message: string) {
    super(message);
    this.name = "UserMessageError";
    this.type = type;
  }

  getStatus() {
    switch (this.type) {
      case "Validation":
        return 400; // Bad Request
      case "Permissions":
        return 403; // Forbidden
      default:
        return 500; // Internal Server Error
    }
  }
}

async function extractResponsePayload(error: Response): Promise<unknown> {
  if (
    error.headers.has("content-length") &&
    Number(error.headers.get("content-length")) > 0
  ) {
    const contentType = error.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      try {
        return await error.json();
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        return await error.text();
      } catch (e) {
        console.error(e);
      }
    }
  }
  return undefined;
}

/**
 * A generic error handler that catches all unhandled errors.
 * Should be the last in the chain.
 */
const fallbackHandler: ErrorHandler = async () => {
  return {
    status: 500,
    details: "An unhandled error occurred.",
  };
};

/**
 * Handle internal human-readable errors that are not incoming from APIs, such as lack of permissions or validation errors.
 */
const userMessageErrorHandler: ErrorHandler = async (error, next) => {
  if (error instanceof UserMessageError) {
    return Promise.resolve({
      status: error.getStatus(),
      message: error.message,
    });
  }
  return next(error, fallbackHandler);
};

/**
 * Handle errors that are responses from the API client (openapi-fetch).
 */
const apiClientResponseHandler: ErrorHandler = async (error, next) => {
  if (
    typeof error === "object" &&
    "response" in error &&
    error.response instanceof Response
  ) {
    return Promise.resolve({
      status: error.response.status,
      correlationId: error.response.headers.get("correlation-id") || undefined,
      details: "error" in error ? error.error : error.response.statusText,
    });
  }
  return next(error, fallbackHandler);
};

/**
 * Handle errors that are responses from the Fetch API.
 */
const fetchResponseHandler: ErrorHandler = async (error, next) => {
  if (error instanceof Response) {
    const payload = await extractResponsePayload(error);

    return Promise.resolve({
      status: error.status,
      correlationId: error.headers.get("correlation-id") || undefined,
      details: payload ?? error.statusText,
    });
  }
  return next(error, fallbackHandler);
};

/**
 * Handle any errors that are unknown objects
 */
const objectErrorHandler: ErrorHandler = async (error, next) => {
  if (typeof error === "object") {
    return Promise.resolve({
      status: 500,
      details: error,
    });
  }
  return next(error, fallbackHandler);
};

/**
 * Handle any errors that are strings, such as HTML responses or plain text errors.
 */
const stringErrorHandler: ErrorHandler = async (error, next) => {
  if (typeof error === "string") {
    // Check if the error is an HTML response
    if (error.includes("<HTML>")) {
      const title = /<TITLE>(.*?)<\/TITLE>/.exec(error);

      return Promise.resolve({
        status: 500,
        details: title?.[1],
      });
    }

    return Promise.resolve({
      status: 500,
      details: error,
    });
  }
  return next(error, fallbackHandler);
};

/**
 * Handle internal errors that are not incoming from the API's like missing IDs in API responses.
 */
const internalErrorHandler: ErrorHandler = async (error, next) => {
  if (error instanceof Error) {
    return Promise.resolve({
      status: 500,
      details: error.message,
    });
  }
  return next(error, fallbackHandler);
};

const handlers: Array<ErrorHandler> = [
  userMessageErrorHandler,
  apiClientResponseHandler,
  fetchResponseHandler,
  internalErrorHandler,
  objectErrorHandler,
  stringErrorHandler,
  fallbackHandler,
];

/*
 * Chain executor
 * -----------------------------------------------------------
 * The Chain of Responsibility pattern is a behavioral design pattern
 * where a request (unknown error) is passed along a chain of handlers, and each handler
 * decides either to process the request (unknown error) or to pass it to the next handler in the chain.
 * This allows for a flexible and decoupled way to handle errors without nested if statements or switch cases.
 * ------------------------------------------------------------
 * To extend the chain, simply add your new error handler function to the `handlers: Array<ErrorHandler>` array in the desired order.
 * IMPORTANT: Avoid adding too much logic inside single handler functions. Always prefer to split logic into smaller functions.
 */
async function runHandlersChain(
  error: NonNullable<unknown>,
  index = 0,
): Promise<HandledError> {
  const handler = handlers[index];

  if (!handler) {
    return {
      status: 500,
      details:
        "Falsy (null or undefined) handler encountered in error handling chain.",
      correlationId: undefined,
    };
  }
  return await handler(error, (e) => runHandlersChain(e, index + 1));
}

export type HandledError = {
  /** HTTP status code */
  status: number;
  /** Human readable and translated message */
  message?: string;
  /** Non-human readable technical details */
  details?: unknown;
  /** Correlation ID for tracing the requests chain */
  correlationId?: string;
};

export type ErrorPayload = Omit<HandledError, "status">;

export function createNextResponse(handledError: HandledError) {
  return NextResponse.json<ErrorPayload>(
    {
      correlationId: handledError.correlationId,
      message: handledError.message,
      details:
        process.env.KEYLOOP_ENV === "prod" ? undefined : handledError.details, // Hide details in production
    },
    {
      status: handledError.status,
    },
  );
}

export async function runErrorHandlers(error: unknown): Promise<HandledError> {
  if (error === null || error === undefined) {
    return {
      status: 500,
      details: "Error is null or undefined.",
    };
  }

  return await runHandlersChain(error, 0);
}

export async function errorResponse(error: unknown) {
  // Run the error through the chain of handlers
  const handledError = await runErrorHandlers(error);

  // Common post error handling action - use carefully
  if (process.env.NODE_ENV !== "test") {
    console.error(handledError);
  }

  if (handledError.status === 401) {
    const keys: Array<string> = global.tokenCache.keys();
    global.tokenCache.del(keys);
  }

  // Return consisten error response to the client
  return createNextResponse(handledError);
}
