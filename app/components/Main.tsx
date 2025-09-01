
import { useState } from "react"


export default function Main() {

    const ingredients = ["Chicken", "Oregano", "Tomatoes"]
    
    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))
    

   
    function handleSubmit(event) {
        event.preventDefault() // this stops the form reloading on the event
        console.log("Form submitted")
        // get the entire form that was submitted via the event
        const formData = new FormData(event.currentTarget)
        console.log(formData)
        const submittedIngredient = formData.get("submitted-ingredient")
        console.log(submittedIngredient)
        // At the moment this won't update the screen as
        // React doesn't know it needs to re-display yet!
        ingredients.push(submittedIngredient?.toString())
        console.log(ingredients)
    }

    return (
        <main className="ingredient-form-container" >
            <form 
                className="add-ingredient-form"
                /* Use onSubmit on the form over btn onClick because
                it is semantically nicer (you are submitting a form)
                and also it will capture if "ENTER" is hit in the 
                input box :) */
                onSubmit={handleSubmit}
            >
                <input 
                    className="ingredient-form-input"
                    type="text"
                    placeholder="e.g. cheese"
                    aria-label="Add ingrediant" 
                    /* Name needed in input form for tracking later */
                    name="submitted-ingredient"
                />
                <button 
                    className="ingredient-form-btn"
                >Add ingredient
                </button>
            </form>
            <ul>
                {ingredientsListItems}
            </ul>
        </main>
    )
}




// This component doesn't use React state so won't cause a re-render
// only React setState will cause a re-render
// export default function Main() {

//     const ingredients = ["Chicken", "Oregano", "Tomatoes"]
    
//     const ingredientsListItems = ingredients.map(ingredient => (
//         <li key={ingredient}>{ingredient}</li>
//     ))
   
//     function handleSubmit(event) {
//         event.preventDefault() // this stops the form reloading on the event
//         console.log("Form submitted")
//         // get the entire form that was submitted via the event
//         const formData = new FormData(event.currentTarget)
//         console.log(formData)
//         const submittedIngredient = formData.get("submitted-ingredient")
//         console.log(submittedIngredient)
//         // At the moment this won't update the screen as
//         // React doesn't know it needs to re-display yet!
//         ingredients.push(submittedIngredient?.toString())
//         console.log(ingredients)
//     }

//     return (
//         <main className="ingredient-form-container" >
//             <form 
//                 className="add-ingredient-form"
//                 /* Use onSubmit on the form over btn onClick because
//                 it is semantically nicer (you are submitting a form)
//                 and also it will capture if "ENTER" is hit in the 
//                 input box :) */
//                 onSubmit={handleSubmit}
//             >
//                 <input 
//                     className="ingredient-form-input"
//                     type="text"
//                     placeholder="e.g. cheese"
//                     aria-label="Add ingrediant" 
//                     /* Name needed in input form for tracking later */
//                     name="submitted-ingredient"
//                 />
//                 <button 
//                     className="ingredient-form-btn"
//                 >Add ingredient
//                 </button>
//             </form>
//             <ul>
//                 {ingredientsListItems}
//             </ul>
//         </main>
//     )
// }