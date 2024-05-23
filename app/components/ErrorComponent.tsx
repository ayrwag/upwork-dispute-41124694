import React from 'react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ExclamationCircleIcon } from '@heroicons/react/24/solid';

interface ErrorProps {
    title?: string | undefined;
    error: string;
    buttonText?: string | undefined;
    onButtonClick: () => void;
}

const ErrorComponent: React.FC<ErrorProps> = ({
    title = 'We&apos;ve encountered a problem!',
    error,
    buttonText = 'Close',
    onButtonClick,
}) => (
    <div className="flex justify-center items-center h-screen w-1/3">
        <Alert>
        <AlertTitle><ExclamationCircleIcon className="h-6 w-6 text-red-500" aria-hidden="true" /> {title}</AlertTitle>
        <p><AlertDescription>
            {error}
        </AlertDescription></p>
        <button className='btn btn-primary' onClick={() => onButtonClick()}>{buttonText}</button>
        </Alert>          
    </div>
);

export default ErrorComponent;
