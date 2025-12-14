import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:3001/graphql",
  documents: ["src/services/graphql/**/*.{ts,tsx,graphql}"],
  // Bỏ qua các file không tìm thấy documents để tránh lỗi crash nếu folder rỗng
  ignoreNoDocuments: true,
  generates: {
    // Cấu hình cho Client Preset (Recommended cho Next.js 15)
    "./src/services/graphql/generated/": {
      preset: "client",
      presetConfig: {
        gqlTagName: "gql", // Tên hàm import (mặc định là graphql)
      },
      // Cấu hình plugin config nếu cần
      config: {
        avoidOptionals: true, // Tránh tạo field dạng T | undefined nếu không cần thiết
      },
    },

    // Giữ lại file schema.graphql để IDE (VSCode) intellisense hoạt động tốt hơn
    "./src/services/graphql/schema.graphql": {
      plugins: ["schema-ast"],
    },
  },
};

export default config;
