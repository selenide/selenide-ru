(($) => {

	let $body = $('body')
		, $menuButton = $('.toggle-menu-button')
		, $langSwich = $('.lang_switch')
		, menuShowClass = 'is-menu-show'
		, isOpenClass = 'is-open'
		, isActiveClass = 'is-active'
		, copyButtonClass = 'button-copy'
		, codeWrapClass = '.highlight'
		, copyTooltipClass = 'copy_tooltip'
		, $codeWrap = $(codeWrapClass);

/*init copy code button*/

	function copyToClipboard(element) {
		var $temp = $("<textarea>");
		$("body").append($temp);
		$temp.val($(element).text()).select();
		document.execCommand("copy");
		$temp.remove();
	}


	$body.find(codeWrapClass).each(function(index, el) {
		$(el).prepend(
			$('<button>')
			.addClass(copyButtonClass)
			.attr({ title : 'Copy' })
		);
		$(el).append(
			$('<div>')
			.addClass(copyTooltipClass)
			.text('Coopied to clipboard')
		);
	});
	$body.on('click', '.'+copyButtonClass, function(event) {
		event.preventDefault();
		$copyCodeWrap = $(event.target).parents(codeWrapClass);
		$copyCodeTooltip = $(event.target).parents(codeWrapClass).find('.'+copyTooltipClass);
		copyToClipboard($copyCodeWrap.find('pre'));
		$copyCodeTooltip.fadeIn().delay(1000).fadeOut();
	});

/* init menu open */
	$menuButton.on('click', function() {
		$body.toggleClass(menuShowClass);
	});


	$(document).click( function(event){
		if( $(event.target).closest('.header').length )
			return;
		$body.removeClass(menuShowClass);
	});

/* init lang_switch open */
	$langSwich.on('click', function() {
		$(this).find('.lang_switch-dropdown').slideToggle()
		.end().toggleClass(isOpenClass);
	});

	$(document).click( function(event){
		if( $(event.target).closest('.lang_switch').length )
			return;
		$langSwich.find('.lang_switch-dropdown').slideUp()
		.end().removeClass(isOpenClass);
	});

/* JS Button scroll */
	$body.on('click', '.js_scroll_button', function(event) {
		event.preventDefault();
		let target = $(this).data('target');

		if(target) {
			let position = $(target).offset().top - 64;  /*64px is header height*/

			$("body, html").animate({
				scrollTop: position
			}, 1000 );
		}
	});

/* Init tabs */
	$body.on('click', '.js_tabs_link', function(event) {
		event.preventDefault();
		let $this = $(this)
			, tabId = $this.attr('href');

		if(!$this.hasClass(isActiveClass)){
			// Scope to the enclosing tab group, so a page can hold several independent tab sets
			let $group = $this.closest('.tabs');
			if (!$group.length) $group = $body;

			$group.find('.js_tabs_link').removeClass(isActiveClass);
			$this.addClass(isActiveClass);

			$group.find('.js_tabs_content').removeClass(isActiveClass);
			$(tabId).addClass(isActiveClass);
		}
	});

/* scroll revel blocks*/
	window.sr = ScrollReveal();
	sr.reveal('.bottom-reveal', {
		viewOffset: { top: 64 },
		duration: 800
	});

/* init js slider */
	$('.js-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 3000
	});

/* particlesJS */
if($('#js_hero_bg').length){
  	particlesJS('js_hero_bg', {
    "particles": {
      "number": {
        "value": 80
      },
      "color": {
        "value": "#7c7d7d"
      },
      "shape": {
        "type": "circle",
        "stroke": {
          "width": 0,
          "color": "#000000"
        }
      },
      "opacity": {
        "value": 0.68,
        "random": false,
        "anim": {
          "enable": false,
          "speed": 1,
          "opacity_min": 0.1,
          "sync": false
        }
      },
      "size": {
        "value": 3,
        "random": true,
        "anim": {
          "enable": false,
          "speed": 40,
          "size_min": 0.1,
          "sync": false
        }
      },
      "line_linked": {
        "distance": 150,
        "color": "#7c7d7d",
        "opacity": 0.4,
      },
      "move": {
        "enable": true,
        "speed": 6,
        "random": true,
      }
    },
    "interactivity": {
      // "detect_on": "canvas",
      "events": {
        "onhover": {
          "enable": false,
        },
        "onclick": {
          "enable": false,
        },
        "resize": true
      },
    },
    "retina_detect": true
  });
}

})(jQuery);
/* Blog post header: keep it visible as a compact bar once the reader starts scrolling.
   The hero keeps its full height in the flow, so the text below doesn't jump. */
(function() {
	var hero = document.querySelector('.hero-post');
	if (!hero) return;
	var compact = false;

	function setCompact(value) {
		if (value === compact) return;
		compact = value;
		if (value) {
			hero.style.height = hero.offsetHeight + 'px';
			hero.classList.add('is-compact');
		} else {
			hero.classList.remove('is-compact');
			hero.style.height = '';
		}
	}

	function update() {
		setCompact(window.scrollY > 40);
	}

	window.addEventListener('scroll', update, { passive: true });
	window.addEventListener('resize', function() {
		if (!compact) return;
		setCompact(false);
		update();
	});
	update();
})();

/* Language switcher: keep the #anchor, so /en/faq.html#settings opens /ru/faq.html#settings */
document.addEventListener('click', function(event) {
	var link = event.target.closest && event.target.closest('.lang_switch-dropdown-item');
	if (link && location.hash) {
		link.href = link.href.split('#')[0] + location.hash;
	}
});
