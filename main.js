let txterea = document.querySelector('#textarea')
let num_char = txterea.value.length;
let num_charel = document.querySelector('.state__characters')
let twit = document.querySelector('.state__twiter')
let word = document.querySelector('.state__num')
let facebook = document.querySelector('.state__facebook')



txterea.addEventListener('input', () => {
    let txterea = document.querySelector('#textarea')
    let num_char = txterea.value.length;
    num_charel.textContent = num_char




    twiterChar = 280 - num_char
    twit.textContent = twiterChar

    facebookChar = 2200 - num_char
    facebook.textContent = facebookChar
    const words = txterea.value.split(' ').length;

    word.textContent = words


    if(txterea.value.length === 0)
    {
        word.textContent = 0
    }


    if(txterea.value.includes('<script>'))
    {
        alert('wrong input')
        txterea.value = txterea.value.replace('<script>',' ' )
    }





    if (twiterChar < 0) {
        twit.classList.add('state__num--2')

    }
    else {
        twit.classList.remove('state__num--2')
    }

    if (facebookChar < 0) {
        facebook.classList.add('state__num--2')

    }
    else {
        facebook.classList.remove('state__num--2')
    }



    

})