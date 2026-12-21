import styles from './page.module.css';

const buttonVariants = [
    { name: 'Base', className: '' },
    { name: 'Primary', className: 'button-primary' },
    { name: 'Secondary', className: 'button-secondary' },
    { name: 'Tertiary', className: 'button-tertiary' },
];

const buttonSizes = [
    { name: 'Small', className: 'container-sm' },
    { name: 'Medium', className: 'container-md' },
    { name: 'Large', className: 'container-lg' },
];

export default function Page() {
    return (
        <main className={styles.page}>
            <h1>Button combination matrix</h1>
            <div className={styles.tableWrapper}>
                <table className={styles.matrix}>
                    <thead>
                        <tr>
                            <th scope='col'>Style / Size</th>
                            {buttonSizes.map((size) => (
                                <th key={size.name} scope='col'>
                                    {size.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {buttonVariants.map((variant) => (
                            <tr key={variant.name}>
                                <th scope='row'>{variant.name}</th>
                                {buttonSizes.map((size) => (
                                    <td key={size.name}>
                                        <button
                                            type='button'
                                            aria-label={`${variant.name} ${size.name} button`}
                                            className={[variant.className, size.className]
                                                .filter(Boolean)
                                                .join(' ')}
                                        >
                                            {variant.name} / {size.name}
                                        </button>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}