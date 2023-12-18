"use client";
import { PHProvider, PostHogPageview } from '../app/providers/posthog'
import { Suspense } from 'react'

import { store } from "./store";
import { Provider } from "react-redux";

export function Providers({ children }: { children: React.ReactNode }) {
    return <>
        <Suspense>
            <PostHogPageview />
        </Suspense>
        <PHProvider><Provider store={store}>{children}</Provider></PHProvider></>
}
