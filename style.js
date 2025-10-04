const OpenNav = document.querySelector('.hamburger');
const NavItem = document.querySelector('.navlist');
const OverLay = document.querySelector('.overlay');

OpenNav.addEventListener('click', function(e){
    NavItem.classList.remove('hidden');
    OverLay.classList.remove('hidden');
});

OverLay.addEventListener('click', function(e){
 NavItem.classList.add('hidden');
    OverLay.classList.add('hidden');   
})