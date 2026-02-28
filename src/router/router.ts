import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../layout/Layout";
import { UseMemo } from "../components/useMemo/UseMemo";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                path: "/useMemo",
                Component: UseMemo,
            },
        ]
    }
])