const ProgressCard = ({ title, value }: { title: string; value: string }) => {
    return (
        <div className="bg-cardbg p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg">{title}</h3>
            <p className="text-3xl text-primary mt-2">{value}</p>
        </div>
    );
};

export default ProgressCard;
