import React from 'react';
import {Col, Row} from 'react-bootstrap';
import './toolbox.css';
import Undoer from '../undoer/Undoer.jsx';
import ColorPicker from '../color-picker/ColorPicker.jsx';
import SizePicker from '../size-picker/SizePicker.jsx';
import {Button, Glyphicon} from 'react-bootstrap';

export default (props) => {
	const {onLoad, onSave} = props;

	return (
		<Col>
			<Row className="toolbox-elem">
				<Col md={12}>
					<label className="btn btn-default load-image-button">
						<Glyphicon bsClass="fa" glyph="folder-open"/>
						{' '}Load
						<input className="load-image-input" type="file"
							accept="image/*"
							onChange={(event) => {
								const file = event.target.files && event.target.files[0];
								if (file && onLoad) {
									onLoad(file);
								}
								event.target.value = '';
							}}
						/>
					</label>
					<Button className="save-image-button" onClick={onSave}>
						<Glyphicon bsClass="fa" glyph="floppy-o"/>
						{' '}Save
					</Button>
				</Col>
			</Row>
			<Row className="toolbox-elem">
				<Undoer/>
			</Row>
			<Row className="toolbox-elem">
				<ColorPicker/>
			</Row>
			<Row className="toolbox-elem">
				<SizePicker/>
			</Row>
		</Col>
	);
}
