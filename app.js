let elImages = document.getElementById('images');
let elBtns = document.querySelectorAll('.btns');

elBtns.forEach((btns,el) => {
    btns.style.backgroundImage = `url("./imgs/${el+1}.png")`;
});

const activeChange = () =>{
    elBtns.forEach((btns) => {
        btns.classList.remove('active');
        this.classList.add('active');
    });
}
function changeImg(){
    elBtns.forEach(() => {
         elImages.src = `./imgs/${this.getAttribute("data-imgs")}.png`;
    });
};
elBtns.forEach((btns)=> {
    btns.addEventListener("click",activeChange);
    btns.addEventListener("click",changeImg);
});
