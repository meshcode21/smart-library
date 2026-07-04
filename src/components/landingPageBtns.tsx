"use client"
import Link from 'next/link'
import { Button } from './ui/button'
import { signOut, useSession } from 'next-auth/react';

export function ViewDemoButton() {
    const { data: session } = useSession();
    return (
        <Link href={session ? "/dashboard" : "/login"}>
            <Button size="lg" variant="outline">
                View Demo
            </Button>
        </Link>
    )
}

export function LoginOutButton() {
    const { data: session } = useSession();

    if (session)
        return (<Button variant="ghost" onClick={() => signOut()}>Log Out</Button>)

    return (
        <Link href="/login">
            <Button variant="ghost">Login</Button>
        </Link>
    )
}
