'use client';

import { SubmitEvent } from 'react';
import FlexibleContainer from '@/components/containers/FlexibleContainer';
import styles from './page.module.css';
import { Input, Button } from '@/components/inputs/exports';
import { useLogin } from './hooks';

export default function Page() {
    const { login, loading, error } = useLogin();

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        login(String(data.get('email')), String(data.get('password')));
    }

    return (
        <main className={styles.main}>
            <FlexibleContainer variant="primary" size="md" direction="column" elevation="md">
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.inputs}>
                        <Input size={1.25} name="email" placeholder="Email" aria-label="Email" type="email" autoComplete="username" required />
                        <Input size={1.25} name="password" placeholder="Password" aria-label="Password" type="password" autoComplete="current-password" required />
                    </div>
                    <Button type="submit" variant="primary" size={1.25} loading={loading} error={error}>Login</Button>
                </form>
            </FlexibleContainer>
        </main>
    );
}