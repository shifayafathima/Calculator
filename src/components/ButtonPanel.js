import "../styles/btn.css";

export default function ButtonPanel(props) {

    const buttons = [
        '7', '8', '9', '/',
        '4', '5', '6', '*',
        '1', '2', '3', '-',
        '0', '.', '=', '+',
        '←', '→', '⌫', 'c'
    ];

    return (
        <div className="grid">
            <div className="grid-sec">

                {buttons.map((btn, index) => (
                    <button
                        key={index}
                        className="b"
                        onClick={() => {

                            if (btn === '←') {
                                props.send("left");

                            } else if (btn === '→') {
                                props.send("right");

                            } else if (btn === '⌫') {
                                props.send("back");

                            } else {
                                props.send(btn);
                            }
                        }}
                    >
                        {btn}
                    </button>
                ))}

            </div>
        </div>
    )
}