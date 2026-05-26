const fades = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {

  fades.forEach(fade => {

    const position =
      fade.getBoundingClientRect().top;

    const windowHeight =
      window.innerHeight;

    if(position < windowHeight - 100){
      fade.classList.add('show');
    }

  });

});