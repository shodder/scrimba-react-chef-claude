

export default function Main() {

    function handleClick() {
        alert("You clicked me")
    }

    function handleHover() {
        alert("You hovered")
    }

    return (
        <main className="ingredient-form-container">
            <form className="add-ingredient-form">
                <input 
                    className="ingredient-form-input"
                    type="text"
                    placeholder="e.g. cheese"
                    aria-label="Add ingrediant" 
                    onMouseOver={handleHover}
                />
                <button 
                    className="ingredient-form-btn"
                    onClick={handleClick}
                >Add ingredient
                </button>
            </form>
        </main>
    )
}