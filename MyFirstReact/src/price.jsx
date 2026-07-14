export default function Price({ oldPrices, newPrices }) {
    return (
        <div>
            <span>{oldPrices}</span>
            &nbsp;&nbsp;
            <span>{newPrices}</span>
        </div>
    );
}