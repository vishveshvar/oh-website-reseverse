import { THREE } from './vendor/libraries.js';
import { vertexShader, fragmentShader } from './webgl.js';

export function ChapterTransition(sceneA, sceneB, stage) {

	const scene = new THREE.Scene();

	const textures = stage.textureLoader.load( stage.imageUrl('/images/transition.png') );

	this.material = new THREE.ShaderMaterial({
		uniforms: {
			tDiffuse1: { value: null },
			tDiffuse2: { value: null },
			mixRatio: { value: 0.0 },
			threshold: { value: 0.1 },
			useTexture: { value: 1 },
			tMixTexture: { value: textures }
		},
		vertexShader: vertexShader,
		fragmentShader: fragmentShader
	});

	const mesh = new THREE.Mesh( new THREE.PlaneGeometry( 1, 1 ), this.material );

	mesh.scale.set(stage.ratio.width, stage.ratio.height, 1)

	scene.add( mesh );

	this.material.uniforms.tDiffuse1.value = sceneA.fbo.texture;
	this.material.uniforms.tDiffuse2.value = sceneB.fbo.texture;
	this.render = function ( delta ) {
		if(stage.glActive) {
			stage.transition[0].material.uniforms.mixRatio.value = stage.glParams.transSceneA;
			stage.transition[1].material.uniforms.mixRatio.value = stage.glParams.transSceneB;
			stage.transition[2].material.uniforms.mixRatio.value = stage.glParams.transSceneC;
			sceneA.render( delta, true );
			sceneB.render( delta, true );
			stage.renderer.setRenderTarget( null );
			stage.renderer.clear();
			stage.renderer.render( scene, stage.camera );
		}
	};

}

export function MenuTransition(sceneEmpty, sceneMenu, stage) {

	const scene = new THREE.Scene();

	const textures = stage.textureLoader.load( stage.imageUrl('/images/transition2.png') );

	const material = new THREE.ShaderMaterial(
	{
		uniforms: {tDiffuse1: {value: null},
		tDiffuse2: {value: null},
		mixRatio: {value: 0.0},
		threshold: {value: 0.3},
		useTexture: {value: 1},
		tMixTexture: {value: textures}
	},
		vertexShader: vertexShader,
		fragmentShader: fragmentShader
	});

	const mesh = new THREE.Mesh( new THREE.PlaneGeometry( stage.ratio.width, stage.ratio.height ), material );

	scene.add( mesh );


	material.uniforms.tDiffuse1.value = sceneEmpty.fbo.texture;
	material.uniforms.tDiffuse2.value = sceneMenu.fbo.texture;

	this.needsTextureChange = false;

	this.render = function ( delta ) {

		material.uniforms.mixRatio.value = stage.transitionParams.transition2;

		if ( stage.transitionParams.transition2 == 0 ) {

			sceneMenu.render( delta, false );

		} else {

			sceneEmpty.render( delta, true );
			sceneMenu.render( delta, false );
			stage.renderer2.setRenderTarget( null );
			stage.renderer2.clear();
			stage.renderer2.render( scene, stage.camera2 );


		}

	};

}
