fetch('https://bebe-htjb.onrender.com/api/users')
      .then(response => response.json())
      .then(json =>{var users_select =document.getElementById("ffff");
        json.forEach(user => {  
            var option = document.createElement("option");
            option.value = user.id;
            option.text = user.name;
            users_select.appendChild(option);
        }); })
      