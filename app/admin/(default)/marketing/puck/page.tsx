"use client"
// Editor.jsx
import { Puck } from "@measured/puck";
import "@measured/puck/dist/index.css";

const config = {
    components: {
        HeadingBlock: {
            fields: {
                children: {
                    type: "text",
                },
            },
            render: ({ children }: any) => {
                return <h1>{children}</h1>;
            },
        },
    },
};

const initialData = {
    content: [],
    root: {},
};


// Save the data to your database
const save = (data: any) => {};

// Render Puck editor
export default function Page() {
    return <Puck config={config as any} data={initialData} onPublish={save} />;
}