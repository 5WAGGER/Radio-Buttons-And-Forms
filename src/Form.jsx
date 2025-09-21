import React from "react"
//https://scrimba.com/learn/learnreact/forms-in-react-radio-buttons-co14c423dbc2026a7a2b997a2

//set the name of the element to mirror the respresented state

export default function Form() {
    const [formData, setFormData] = React.useState(
        {
            firstName: "", 
            lastName: "", 
            email: "", 
            comments: "", 
            isFriendly: true,
            employment: "",
            favColor: "",
            
        }
    )

  const [display, setDisplay] = React.useState(false)
  
    console.log(formData.employment)
    
    function handleChange(event) {
        const {name, value, type, checked} = event.target
        setFormData(prevFormData => {
            return {
                ...prevFormData,
                [name]: type === "checkbox" ? checked : value
            }
        })
    }

  const friendStatus = formData.isFriendly ? 'You are friendly :)' : 'You are not friendly :('

  let status=`${formData.firstName}
                ${formData.lastName}
                says "${formData.comments}".
                Their 
                
                
                favorite color is ${formData.favColor}.\n
                
They're work status is: ${formData.employment}.
  ${friendStatus}
          `

  
//Friend Status: ${friendStatus}\n
  function handleSubmit(event) {
        event.preventDefault()
        // submitToApi(formData)
        console.log(formData)
        setDisplay(true)
        
        
    }

  /**  <h1>{status}</h1>
         {formData.firstName
         formData.lastName{formData.email}</h1>
         <h1>Comments: {formData.comments}</h1>
         <h1>{friendStatus}</h1>
         <h1>Color: {formData.favColor}</h1>
          <h1>Employment Status: {formData.employment}</h1>*/
    
    return (
      <div>
        
        {display && <h1>{status}</h1>}
        
       
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="First Name"
                onChange={handleChange}
                name="firstName"
                value={formData.firstName}
            />
            <input
                type="text"
                placeholder="Last Name"
                onChange={handleChange}
                name="lastName"
                value={formData.lastName}
            />
            <input
                type="email"
                placeholder="Email"
                onChange={handleChange}
                name="email"
                value={formData.email}
            />
            <textarea 
                value={formData.comments}
                placeholder="Comments"
                onChange={handleChange}
                name="comments"
            />
            <input 
                type="checkbox" 
                id="isFriendly" 
                checked={formData.isFriendly}
                onChange={handleChange}
                name="isFriendly"
            />
            <label htmlFor="isFriendly">Are you friendly?</label>
            <br />
            <br />
            
            <fieldset>
                <legend>Current employment status</legend>
                
                <input 
                    type="radio"
                    id="unemployed"
                    name="employment"
                    value="unemployed"
                    checked={formData.employment === "unemployed"}
                    onChange={handleChange}
                />
                <label htmlFor="unemployed">Unemployed</label>
                <br />
                
                <input 
                    type="radio"
                    id="part-time"
                    name="employment"
                    value="part-time"
                    checked={formData.employment === "part-time"}
                    onChange={handleChange}
                />
                <label htmlFor="part-time">Part-time</label>
                <br />
                
                <input 
                    type="radio"
                    id="full-time"
                    name="employment"
                    value="full-time"
                    checked={formData.employment === "full-time"}
                    onChange={handleChange}
                />
                <label htmlFor="full-time">Full-time</label>
                <br />
                
            </fieldset>
          <br/>
          <label htmlFor="favColor">What is your favorite color?</label>
            <br />
            <select 
                id="favColor"
                value={formData.favColor}
                onChange={handleChange}
                name="favColor"
            >
                <option value="">-- Choose --</option>
                <option value="red">Red</option>
                <option value="orange">Orange</option>
                <option value="yellow">Yellow</option>
                <option value="green">Green</option>
                <option value="blue">Blue</option>
                <option value="indigo">Indigo</option>
                <option value="violet">Violet</option>
            </select>
          <br />
            <br />
            <button>Submit</button>
        </form>
        </div>
    )
}
