/* global cmplz_datarequests */

/**
 * Close Form
 */
const cmplz_close_button = document.querySelector( '.cmplz-datarequest.cmplz-alert .cmplz-close' );
if ( cmplz_close_button ) {
	cmplz_close_button.addEventListener( 'click', function() {
		this.parentNode.style.display = 'none';
	} );
}

/**
 * Submit Form
 */
const cmplz_submit_button = document.querySelector( '#cmplz-datarequest-submit' );
if ( cmplz_submit_button ) {
	cmplz_submit_button.addEventListener( 'click', function( e ) {
		e.preventDefault();
		const cmplz_datarequests_request = new XMLHttpRequest();
		cmplz_datarequests_request.open( 'POST', cmplz_datarequests.url, true );
		const cmplz_datarequests_data = {};
		const cmplz_elements = document.querySelector( '#cmplz-datarequest-form' ).elements;
		for ( const element of cmplz_elements ) {
			cmplz_datarequests_data[ element.name ] = element.type === 'checkbox' ? element.checked : element.value;
		}

		cmplz_datarequests_request.setRequestHeader( 'Content-type', 'application/json' );
		cmplz_datarequests_request.send( JSON.stringify( cmplz_datarequests_data ) );
		cmplz_datarequests_request.onreadystatechange = function() {
			if ( cmplz_datarequests_request.readyState === XMLHttpRequest.DONE ) {
				const response = JSON.parse( cmplz_datarequests_request.responseText );
				const cmplz_alert = document.querySelector( '.cmplz-datarequest.cmplz-alert' );
				if ( cmplz_alert ) {
					// The server returns plain translated sentences: show them as text.
					cmplz_alert.querySelector( '#cmplz-message' ).textContent = response.message;
					if ( response.success ) {
						document.querySelector( '#cmplz-datarequest-form' ).style.display = 'none';
						cmplz_alert.classList.remove( 'cmplz-error' );
						cmplz_alert.classList.add( 'cmplz-success' );
						cmplz_alert.style.display = 'block';
						window.cmplz_deny_all();
					} else {
						cmplz_alert.classList.remove( 'cmplz-success' );
						cmplz_alert.classList.add( 'cmplz-error' );
						cmplz_alert.style.display = 'block';
					}
				}
			}
		};
	} );
}
