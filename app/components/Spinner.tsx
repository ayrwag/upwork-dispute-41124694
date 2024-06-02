import spinner from './spinner.module.css';

const Spinner: React.FC = () => {
return (
    <div className={spinner.centered}>
        <h1 className={spinner.title}>Reviewing your personalized data...</h1>
        <div className={spinner.spinner}>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        </div>
    </div>
)
}

export default Spinner;
