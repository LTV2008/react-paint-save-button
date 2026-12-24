

class Editor {

	constructor(canvas, width, height) {
		this.canvas = canvas;
		this.ctx = canvas.getContext('2d');
		this.width = width;
		this.height = height;
		this.updateCanvasPosition(canvas);
	}

	updateCanvasPosition(canvas) {
		const {top, left} = this.canvas.getBoundingClientRect();
		this.top = top;
		this.left = left;
	}

	clearCanvas() {
		if (this.ctx) {
			this.ctx.clearRect(0, 0, this.width, this.height);
		}
	}

	drawStateInWholeCanvas(image) {
		if (image) {
			this.ctx.putImageData(image, 0, 0);
		}
	}

	drawState(state) {
		this.clearCanvas();
		this.drawStateInWholeCanvas(state);
	}

	getCursorPosition(e) {
		return {
			x: e.clientX - this.left,
			y: e.clientY - this.top
		}
	}

	getState() {
		return this.ctx.getImageData(0, 0, this.width, this.height);
	}

	loadImage(file, callback) {
		if (!file || (file.type && file.type.indexOf('image/') !== 0) ||
			typeof FileReader == 'undefined') {
			return;
		}

		const reader = new FileReader();
		reader.onload = () => {
			const ImageConstructor = typeof window != 'undefined' && window.Image ?
				window.Image : Image;
			const image = new ImageConstructor();
			image.onload = () => {
				if (this.ctx) {
					this.clearCanvas();
					this.ctx.drawImage(image, 0, 0, this.width, this.height);
					if (callback) {
						callback(this.getState());
					}
				}
			};
			image.src = reader.result;
		};
		reader.readAsDataURL(file);
	}

}

export default Editor;
