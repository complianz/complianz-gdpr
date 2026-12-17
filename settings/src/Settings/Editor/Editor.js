import { useState, useEffect, memo } from '@wordpress/element';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import {
	ClassicEditor,
	Essentials,
	Autoformat,
	Bold,
	Italic,
	BlockQuote,
	Heading,
	Image,
	ImageCaption,
	ImageStyle,
	ImageToolbar,
	Indent,
	Link,
	List,
	MediaEmbed,
	Paragraph,
	PasteFromOffice,
	PictureEditing,
	Table,
	TableToolbar,
	TextTransformation,
} from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';
import { __ } from '@wordpress/i18n';

import useFields from '../Fields/FieldsData';

/**
 * Same plugin set as the former predefined classic build, minus the cloud services
 * (CKBox, CKFinder, EasyImage, image upload) that never had an adapter here. Keeping
 * Image, PictureEditing, MediaEmbed and Table means existing content with those elements
 * (including <picture> sources) is not stripped when the editor loads it.
 */
const editorConfig = {
	licenseKey: 'GPL',
	plugins: [
		Essentials,
		Autoformat,
		Bold,
		Italic,
		BlockQuote,
		Heading,
		Image,
		ImageCaption,
		ImageStyle,
		ImageToolbar,
		Indent,
		Link,
		List,
		MediaEmbed,
		Paragraph,
		PasteFromOffice,
		PictureEditing,
		Table,
		TableToolbar,
		TextTransformation,
	],
	toolbar: [
		'undo',
		'redo',
		'heading',
		'|',
		'bold',
		'italic',
		'link',
		'bulletedList',
		'numberedList',
		'blockQuote',
		'insertTable',
	],
	image: {
		toolbar: [
			'imageStyle:inline',
			'imageStyle:block',
			'imageStyle:side',
			'|',
			'toggleImageCaption',
			'imageTextAlternative',
		],
	},
	table: {
		contentToolbar: [ 'tableColumn', 'tableRow', 'mergeTableCells' ],
	},
	// The badge is required under the GPL license key (always shown: logo and link);
	// keep it inside the editable area. label: null shows the logo without the text.
	ui: {
		poweredBy: {
			position: 'inside',
			side: 'right',
			label: null,
		},
	},
};

const Editor = ( { id, value, onChange } ) => {
	const [ editorState, setEditorState ] = useState( value );
	const [ view, setView ] = useState( 'wysiwyg' );
	const [ htmlValue, setHtmlValue ] = useState( value );
	const { getFieldValue, updateField, setChangedField } = useFields();

	useEffect( () => {
		if ( htmlValue === value ) {
			return;
		}

		const typingTimerHtml = setTimeout( () => {
			setEditorState( htmlValue );
		}, 500 );

		return () => {
			clearTimeout( typingTimerHtml );
		};
	}, [ htmlValue ] );

	useEffect( () => {
		if ( editorState === value ) {
			return;
		}

		const typingTimer = setTimeout( () => {
			updateField( id, editorState );
			setHtmlValue( editorState );
			setChangedField( id, editorState );
			onChange( editorState );
		}, 500 );

		return () => {
			clearTimeout( typingTimer );
		};
	}, [ editorState ] );

	useEffect( () => {
		setEditorState( value );
	}, [ getFieldValue( id ) ] );

	const toggleView = () => {
		if ( view === 'wysiwyg' ) {
			setView( 'html' );
		} else {
			setView( 'wysiwyg' );
		}
	};

	const onChangeHtml = ( html ) => {
		setHtmlValue( html );
		setEditorState( html );
	};

	return (
		<>
			<button
				className="button button-default"
				onClick={ () => toggleView() }
			>
				{ view === 'wysiwyg' && 'HTML' }
				{ view === 'html' && __( 'Editor', 'complianz-gdpr' ) }
			</button>
			{ view === 'html' && (
				<>
					<textarea
						rows="8"
						onChange={ ( e ) => onChangeHtml( e.target.value ) }
						value={ htmlValue }
					></textarea>
				</>
			) }
			{ view === 'wysiwyg' && (
				<>
					<CKEditor
						editor={ ClassicEditor }
						config={ editorConfig }
						data={ editorState }
						onChange={ ( event, editor ) => {
							const data = editor.getData();
							setEditorState( data );
						} }
					/>
				</>
			) }
		</>
	);
};

export default memo( Editor );
