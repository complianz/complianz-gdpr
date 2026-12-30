<?php
defined('ABSPATH') or die();

/**
 * @param $field
 * @param $field_id
 *
 * @return mixed
 */
function cmplz_remove_fields($field, $field_id){
	if ( $field_id === 'regions' && cmplz_get_option('use_country') ) {
		$field['type']= 'multicheckbox';
	}

	return $field;
}
add_filter('cmplz_field', 'cmplz_remove_fields', 10, 2);





