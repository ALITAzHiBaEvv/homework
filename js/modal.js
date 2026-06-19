//MODAL

const openModalBtn = document.querySelector('#btn-get')
const closeModalBtn = document.querySelector('.modal_close')
const modal = document.querySelector('.modal')

const openModal = () => {
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    modal.style.display = 'none'
    document.body.style.overflow = ''

}

openModalBtn.onclick = () => openModal()
openModalBtn.onclick = () => closeModal()