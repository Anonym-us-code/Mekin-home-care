function getElement(selector){
    let element = document.querySelector(selector);
    if(element)return element;
    throw new Error(`There is no ${selector} class. Check again`);
};

$('button.navBtn').click(
    function(e){
        $('ul.listItems').toggleClass('addHeight');
    }
)
