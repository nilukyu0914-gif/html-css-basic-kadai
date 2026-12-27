$(function () {
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();

    let target =$(this).attr('href');

    if (target === '#' || $(target).length === 0) {
  return;
  }

    let position = $(target).offset().top;

    $('html, body').animate({
      scrollTop:position
    }, 600);
  });
});