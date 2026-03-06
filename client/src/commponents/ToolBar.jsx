import CategoryModal from "../modals/categoryModal";

export default function ToolBar({ onPrev, onNext, onCategory }) {

    return (
        <>
            <section
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px'
                }}
            >
                <button onClick={() => onPrev()}>prev</button>
                <button onClick={() => onCategory()}>category</button>
                <button onClick={() => onNext()}>next</button>
            </section>

        </>
    )
}