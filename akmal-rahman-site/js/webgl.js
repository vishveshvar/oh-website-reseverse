import { THREE, OrbitControls } from './vendor/libraries.js';

// Authored shader programs and renderer scene constructors.
export const vertexShader = `
	varying vec2 vUv;
	void main() {
		vUv = vec2( uv.x, uv.y );
		gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
	}
`;
export const fragmentShader = `
	uniform float mixRatio;
	uniform sampler2D tDiffuse1;
	uniform sampler2D tDiffuse2;
	uniform sampler2D tMixTexture;
	uniform int useTexture;
	uniform float threshold;
	varying vec2 vUv;
	void main() {
		vec4 texel1 = texture2D( tDiffuse1, vUv );
		vec4 texel2 = texture2D( tDiffuse2, vUv );
		vec4 transitionTexel = texture2D( tMixTexture, vUv );
		float r = mixRatio * (1.0 + threshold * 2.0) - threshold;
		float mixf=clamp((transitionTexel.r - r)*(1.0/threshold), 0.0, 1.0);
		gl_FragColor = mix( texel1, texel2, mixf );
	}
`;

export function setMesh(element, value, type) {

	if(type == 'pos') {

		element.position.z = value

	} else {

		element.scale.x = element.scale.y = element.scale.z = value

	}
}

export function ChapterScene(number, stage) {

	const scene = new THREE.Scene();
	stage.camera = new THREE.PerspectiveCamera( stage.fov, stage.ratio.width / stage.ratio.height, 10, 10000 );
	stage.camera.position.set( 0, 0, stage.perspective );

	const renderTargetParameters = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBFormat };
	this.fbo = new THREE.WebGLRenderTarget( stage.ratio.width, stage.ratio.height, renderTargetParameters );

	stage.sceneGroup[number] = new THREE.Group()
	scene.add( stage.sceneGroup[number] );

	this.render = function ( delta, rtt ) {

		if(stage.glActive) {

			stage.camera.lookAt( new THREE.Vector3(0, 0, 0));

			if(stage.transitionParams.transition2 < 1) {

				if(stage.isExp && !stage.isMobile) {
					stage.camera.position.z += ( stage.mouseZ - stage.camera.position.z ) * 0.05;
					stage.camera.position.x += ( stage.mouseX - stage.camera.position.x ) * 0.08;
					stage.camera.position.y += ( - stage.mouseY - stage.camera.position.y ) * 0.08;

					const grp = stage.sceneGroup[number];
					if (grp && grp.children) {
						const normX = stage.camera.position.x;
						const normY = stage.camera.position.y;
						for (let c = 0; c < grp.children.length; c++) {
							const child = grp.children[c];
							const role = child.userData && child.userData.layerRole;
							if (!role) continue;
							const mult = role === 'bg' ? -0.35 : (role === 'mid' ? 0.15 : 0.75);
							child.position.x = normX * mult;
							child.position.y = normY * mult;
						}
					}
				}

				if ( rtt ) {

					stage.renderer.setRenderTarget( this.fbo );
					stage.renderer.clear();
					stage.renderer.render( scene, stage.camera );

				} else {

					stage.renderer.setRenderTarget( null );
					stage.renderer.render( scene, stage.camera );

				}

			}
		}

	}

	if(number == 4) {

		stage.controls = new OrbitControls( stage.camera, stage.renderer.domElement );
		stage.controls.enabled = false

		stage.initPlans()

	}

}

export function MenuScene(number, stage) {

	const scene = new THREE.Scene();
	stage.camera2 = new THREE.PerspectiveCamera( stage.fov, stage.ratio.width / stage.ratio.height, 10, 10000 );
	stage.camera2.position.set( 0, 0, stage.perspective );

	const renderTargetParameters = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBFormat };
	this.fbo = new THREE.WebGLRenderTarget( stage.ratio.width, stage.ratio.height, renderTargetParameters );

	this.render = function ( delta, rtt ) {

		if ( rtt ) {

			stage.renderer2.setRenderTarget( this.fbo );
			stage.renderer2.clear();
			stage.renderer2.render( scene, stage.camera2 );

		} else {

			stage.renderer2.setRenderTarget( null );
			stage.renderer2.render( scene, stage.camera2 );

		}

	};

	if(number == 1){

		scene.add( new THREE.Mesh( new THREE.PlaneGeometry( stage.ratio.width , stage.ratio.height ), new THREE.MeshBasicMaterial({ color: 0x040404 }) ) );

	}
}
