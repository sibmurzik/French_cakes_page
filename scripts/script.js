
$(document).ready(function(){
    //Popup menu
    $('#burger').click(function(){
        $('#menu').addClass('open');
    })
    $('#menu *').click(function(){
        $('#menu').removeClass('open');
    })

    //Sent selection to  the ordering form
    $('.product-card__button').on('click', function(){
        let title =  $(this).siblings('.product-card__title').text();
        //console.log(title);
        $('#choose').val(title);
    })

    //Part 1   . Form's validation.
    let phone = $('#tel');
    phone.inputmask({"mask": "+375(99) 999-99-99"});

    let loader = $('#loader');

    $('#form-submit').on('click', function(event){

        let choose = $('#choose');
        let name = $('#name');

        $('.form-error').hide();
        $('.cake_order__input').css('border-color' , '#821328');

        let hasError = false;

        if (!choose.val()) {
            choose.next().show();
            choose.css('border-color', 'red');
            hasError = true;
        }

        if (!name.val()) {
            name.next().show();
            name.css('border-color', 'red');
            hasError = true;
        }

        if (!phone.val()) {
            phone.next().show();
            phone.css('border-color', 'red');
            hasError = true;
        }

        if (!hasError) {
            loader.show();
            $.ajax({
                method: "POST",
                url: "http://testologia.site/checkout",
                data: { choose: choose.val(), name : name.val() , phone : phone.val() },
            })
                .done(function( msg ) {
                    console.log( msg);
                    loader.hide();
                    if (msg.success) {
                        //alert("Success!");
                        $('#success-message').css('display', 'flex');
                    }
                    else {
                        alert("Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ.");
                    }
                });

        }

        event.preventDefault();

    })

    //Part 2 . Slick   slider.
    $('.center').slick({
        slidesToShow: 4,
        responsive: [
            {
                breakpoint: 1220 ,
                settings: {
                    centerMode: true,
                    centerPadding: '20px',
                    slidesToShow: 3
                }
            },

            {
                breakpoint: 900 ,
                settings: {
                    centerMode: true,
                    centerPadding: '30px',
                    slidesToShow: 2,
                }
            },

            {
                breakpoint: 660,
                settings: {
                    centerMode: true,
                    centerPadding: '20px',
                    slidesToShow: 1
                }
            }
        ]
    });

    //Part 3 . WOW animation
    new WOW().init();

    productImages = $('.product-image')

    productImages.magnificPopup({
        type:'image',
        mainClass: 'my-custom-class',
    });
    productImages.click( function(){
        source = $(this).attr('src');
        //console.log(source);
        $.magnificPopup.open({
            items: {
                src: source,
            },
            type: 'image'
        });
    })




})


