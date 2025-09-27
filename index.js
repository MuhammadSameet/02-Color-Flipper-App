const li = document.querySelectorAll(".btn")
let body = document.querySelector("body")

li.forEach(function (button) {
    button.addEventListener('click', function (e) {
        console.log(e.target.inner);

        if (e.target.id == 'grey') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'yellow') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'blue') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'purple') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'green') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'pink') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'orange') {
            body.style.backgroundColor = e.target.id
        }
        else if (e.target.id == 'brown') {
            body.style.backgroundColor = e.target.id
        }

    })
})


