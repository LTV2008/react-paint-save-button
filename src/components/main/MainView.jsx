import React, {Component, PropTypes} from 'react';
import {Col} from 'react-bootstrap';
import Canvas from '../canvas/Canvas.jsx';
import Toolbox from '../toolbox/Toolbox.jsx';
import './main.css';

export default class MainView extends Component {

	static propTypes = {
		width: PropTypes.number.isRequired,
		height: PropTypes.number.isRequired,
		store: PropTypes.any.isRequired
	};

	render() {
		const {width, height, store} = this.props;

		return (
			<Col className="main" lgOffset={2} lg={8} md={12} sm={12} xs={12}>
				<Col lg={7} md={7} sm={7} xs={12}>
					<Canvas ref={(canvas) => { this.canvas = canvas; }}
						width={width} height={height} store={store}/>
				</Col>
				<Col md={5} lg={5} sm={4} xs={12}>
					<Toolbox
						onLoad={(file) => this.canvas && this.canvas.loadImage(file)}
						onSave={() => this.canvas && this.canvas.saveImage()}
					/>
				</Col>
			</Col>
		);
	}
}
