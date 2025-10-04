const OpenMenu = document.querySelector('.hamburger');
const NavItems = document.querySelector('.NavItems');
const CloseMenu = document.querySelector('.logo');

OpenMenu.addEventListener('click', function(e){
NavItems.classList.remove('hidden');
});
CloseMenu.addEventListener('click', function(e){
    NavItems.classList.add('hidden');
});

