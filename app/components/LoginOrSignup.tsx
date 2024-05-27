'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import LoginModal from './LoginModal';

const LoginOrSignup = () => (
    <>
        <Button
            variant="ghost"
            size="3"
            style={{ color: 'white', cursor: 'pointer' }}
            className="cursor-pointer"
        >
            Sign up
        </Button>
        <div className="mx-3 font-lg"> | </div>
        <Dialog.Root>
            <Dialog.Trigger>
                <Button
                    style={{ color: 'white', cursor: 'pointer' }}
                    variant="ghost"
                    size="3"
                    className="text-white"
                >
                    Login
                </Button>
            </Dialog.Trigger>
            <LoginModal />
        </Dialog.Root>
    </>
);

export default LoginOrSignup;
