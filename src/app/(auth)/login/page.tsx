import Link from "next/link";

export default function LoginPage() {
  return (
    <Link href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google`}>
      Login with google
    </Link>
  );
}
