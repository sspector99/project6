import 'material-symbols/outlined.css';
import './styles.css';

import "@m3e/web/theme";
import '@m3e/web/icon';
import '@m3e/web/nav-rail';
import "@m3e/web/icon-button";
import "@m3e/web/heading";

const homePage = document.getElementById('page-home')

homePage.style.display = 'block'

const navRail = document.getElementById("nav-rail")

const homeBtn = document.getElementById('home-btn')

navRail.addEventListener('click', (event) => {
    const clickedItem = event.target.closest('m3e-nav-item')
    if (!clickedItem) return

    const value = clickedItem.getAttribute('value')

    const pages = document.getElementsByClassName('page')

    for (let i=0; i<pages.length; i++) {

        pages[i].style.display = 'none'

    }

    function showHideDivs() {
        const div = document.getElementById(`page-${value}`)

        div.style.display = 'block'
    }

    showHideDivs()
})

homeBtn.addEventListener('click', (event) => {

    const clickedItem = event.target.closest('#home-btn')
    if (!clickedItem) return

    const pages = document.getElementsByClassName('page')

    for (let i=0; i<pages.length; i++) {

        pages[i].style.display = 'none'

    }

    const navItemHome = document.getElementById('nav-item-home')

    navItemHome.setAttribute('selected', '')

    homePage.style.display = 'block'

})