import { createInertiaApp } from "@inertiajs/react";

const root = document.getElementById("app");

if (root?.dataset.page) {
  void createInertiaApp({
    pages: "../pages",
    strictMode: true,
    defaults: {
      form: {
        forceIndicesArrayFormatInFormData: false,
        withAllErrors: true,
      },
      visitOptions: () => {
        return { queryStringArrayFormat: "brackets" };
      },
    },
  });
}
