let singup = document.getElementById('signup')
addEventListener( 'submit',(e)=>{
     e.preventDefault()
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let country = document.getElementById('country').value
    let password = document.getElementById('password').value
        let phone = document.getElementById('phone').value
  let data = {
    name : name ,
    email : email,
    country : country,
    password : password,
    phone : phone,

  }
  console.log(data)
    
})

let sinin = document.getElementById('signin')
addEventListener('submit',(e)=>{
    e.preventDefault()

    let name = document.getElementById('signin-name').value
    let email = document.getElementById('signin-email').value
    let password = document.getElementById('signin-password').value

    let option ={
        yourname : name,
        maile : email,
        pwd   : password
    }
    console.log(option)
})
