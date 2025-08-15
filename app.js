const shareIconInactive = document.querySelector('.shareIconInactive') // ez a default, amit eloszor klikkel meg a user
const shareIconActive = document.querySelector('.shareIconActive') // MOBILON erre valt at klikk utan/DESKTOPON ennek kell megvaltoztatni a szinet
const shareSectionActive = document.querySelector('.shareSectionActive') // MOBILON ES DESKTOPON erre valt at az elso klikk utan a ui 
const shareSectionInactive = document.querySelector('.shareSectionInactive')

function share() {
    if (window.matchMedia("(max-width: 1023px)").matches) {
            shareSectionActive.classList.toggle('hide')
            shareSectionInactive.classList.toggle('hide')
    } else { 
        shareSectionActive.classList.toggle('hide')
        shareIconInactive.classList.toggle('iconClicked')
    }
}

shareIconInactive.addEventListener('click', share)
shareIconActive.addEventListener('click', share)
