jQuery(document).ready(function(){
	jQuery(document).on("click",".menu button.fa-navicon",function(){
		jQuery(this).next("ul").slideToggle();
	});	
	jQuery(document).on("click",".asked_questions ul li h5",function(){
		jQuery(this).next("div").slideToggle();
		jQuery(this).toggleClass("open");
		jQuery(".asked_questions ul li .content_box").not(jQuery(this).next("div")).slideUp();
		jQuery(".asked_questions ul li h5").not(this).removeClass("open");
		
	});
	
	jQuery(document).on("click",".step_content ul li a",function(e){
		e.preventDefault();
		var id=jQuery(this).parents(".step_content").data("id");
		jQuery("strong.step").html(id+1);
		jQuery(".step_form input[name='step"+id+"']").val(jQuery(this).html());
		jQuery(this).parents(".step_content").removeClass("active");
		jQuery(this).parents(".step_content").next(".step_content").addClass("active");
		jQuery("li#step"+id).removeClass("active");
		jQuery("li#step"+(id+1)).addClass("active");
		for(var i=1; i <=id;i++ ){ jQuery("li#step"+i).addClass("complete");}
	});	
	jQuery(document).on("click",".step_content .nextstep",function(e){
		e.preventDefault();
		var id=jQuery(this).parents(".step_content").data("id");
		jQuery("strong.step").html(id+1);
		jQuery(".step_form input[name='step"+id+"']").val(jQuery(this).prev(".show_price").html());
		jQuery(this).parents(".step_content").removeClass("active");
		jQuery(this).parents(".step_content").next(".step_content").addClass("active");
		jQuery("li#step"+id).removeClass("active");
		jQuery("li#step"+(id+1)).addClass("active");
		for(var i=1; i <=id;i++ ){ jQuery("li#step"+i).addClass("complete");}
	});	
	jQuery(document).on("click","ul li.complete",function(e){
		jQuery("strong.step").html(jQuery(this).data("id"));
		jQuery(".fill_steps li").removeClass("active");
		jQuery(this).addClass("active");
		jQuery(this).removeClass("complete");
		jQuery(this).nextAll(".fill_steps li").removeClass("complete");
		jQuery(".step_content").removeClass("active");
		jQuery(".step_content."+jQuery(this).attr("id")).addClass("active");
		
	});
	
	jQuery(document).on("click",".back_step",function(e){
		var id=jQuery(this).data("id");
		jQuery("strong.step").html(id-1);
		jQuery(".fill_steps li").removeClass("active");
		jQuery(".fill_steps li#step"+id).removeClass("complete");
		jQuery(".fill_steps li#step"+(id-1)).removeClass("complete");
		jQuery(".fill_steps li#step"+(id-1)).addClass("active");
		jQuery(".step_content").removeClass("active");
		
		jQuery(this).parents(".step_content").prev(".step_content").addClass("active");
		
	});
	
});
jQuery(window).load(function() {
	jQuery("select[name='calltime'] option:first-child").val('');
	
});

jQuery(document).ready(function() {
  jQuery(document).on("click",'.scroll_btn',function( e ) {
    e.preventDefault();
    jQuery("body, html").animate({ 
      scrollTop: jQuery( jQuery(this).data('scroll') ).offset().top 
    }, 1000);

  });
  
  jQuery(document).on("change",'select[name="calltime"]',function( e ) {
	  if(jQuery(this).val()!=""){jQuery(this).addClass("chngecolor");}else{jQuery(this).removeClass("chngecolor");}
	  
  }); 
});

jQuery(document).on("keydown","input[name='mobile'],input[name='your-phone']",function (e) {
		if (jQuery.inArray(e.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 ||
           (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) || 
             (e.keyCode >= 35 && e.keyCode <= 40)) {
                return;
        }
       if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    });






	// ----------------------------------------


	// <script src="https://code.jquery.com/jquery-3.6.0.min.js">  
	// jQuery(document).ready(function () {
	// 	function checkFilledFields() {
	// 		jQuery(".wpcf7-form-control").each(function () {
	// 			let parent = jQuery(this).closest(".input_box, .form_filed").find(".text_label-form");
	// 			if (jQuery(this).val().trim() !== "") {
	// 				parent.addClass("active-label-2"); // Agar input filled hai, to class add karein
	// 			} else {
	// 				parent.removeClass("active-label-2"); // Agar input empty hai, to class remove karein
	// 			}
	// 		});
	// 	}

	// 	// Jab input ya textarea field par focus ho, to class add karein
	// 	jQuery(".wpcf7-form-control").on("focus", function () {
	// 		jQuery(this).closest(".input_box, .form_filed").find(".text_label-form").addClass("active-label-2");
	// 	});

	// 	// Jab input ya textarea field se focus hat jaye, tab check karein
	// 	jQuery(".wpcf7-form-control").on("blur", function () {
	// 		checkFilledFields();
	// 	});

	// 	// Page load hone par bhi agar koi field filled hai, to class add karein
	// 	checkFilledFields();
	// });


	jQuery(document).ready(function () {
		let currentIndex = 0;
		const slides = $(".review-item");
		const dots = $(".nav-dot");
		const totalSlides = slides.length;
		let autoSlide;
		let startX;
		let isDragging = false;

		function showSlide(index) {
			slides.removeClass("active").eq(index).addClass("active");
			dots.removeClass("active").eq(index).addClass("active");
		}

		function nextSlide() {
			currentIndex = (currentIndex + 1) % totalSlides;
			showSlide(currentIndex);
		}

		function prevSlide() {
			currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
			showSlide(currentIndex);
		}

		dots.click(function () {
			currentIndex = jQuery(this).index();
			showSlide(currentIndex);
			resetAutoSlide();
		});

		function startAutoSlide() {
			autoSlide = setInterval(nextSlide, 5000);
		}

		function resetAutoSlide() {
			clearInterval(autoSlide);
			startAutoSlide();
		}

		jQuery(".reviews-container").on("mousedown touchstart", function (event) {
			isDragging = true;
			startX = event.type === "touchstart" ? event.originalEvent.touches[0].clientX : event.clientX;
		});

		jQuery(".reviews-container").on("mousemove touchmove", function (event) {
			if (!isDragging) return;
			let moveX = event.type === "touchmove" ? event.originalEvent.touches[0].clientX : event.clientX;
			if (startX - moveX > 50) {
				nextSlide();
				resetAutoSlide();
				isDragging = false;
			} else if (moveX - startX > 50) {
				prevSlide();
				resetAutoSlide();
				isDragging = false;
			}
		});

		jQuery(".reviews-container").on("mouseup touchend", function () {
			isDragging = false;
		});

		startAutoSlide();
	});



jQuery(document).ready(function () {
    jQuery(window).on("scroll", function () {
        if (jQuery(this).scrollTop() > 680) {
            jQuery(".hides-div").fadeIn();
        } else {
            jQuery(".hides-div").fadeOut();
        }
    });
});