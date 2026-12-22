import type { StudyStage } from './ml-curriculum';
export const interpretabilityCurriculum: StudyStage[] = [
	{
		id: 'goals',
		title: 'Explanation goals and interpretable models',
		level: 'Foundations',
		before: 'Supervised learning, model evaluation, and basic neural networks.',
		goal: 'What an explanation is for, how to test it, counterfactuals, and models that are understandable by construction.',
		checkpoint:
			'Choose one decision task and compare an interpretable model with a black box plus an explanation.',
		readings: [
			'rigorous-science',
			'counterfactual-explanations',
			'interpretable-by-design',
			'protopnet',
			'concept-bottleneck'
		],
		core: ['rigorous-science', 'interpretable-by-design', 'concept-bottleneck']
	},
	{
		id: 'visual',
		title: 'Visual explanations',
		level: 'Foundations',
		before: 'Convolutional networks, image classification, gradients, and backpropagation.',
		goal: 'Saliency, class activation maps, optimized images, unit labels, and tests that separate a useful map from a pleasing one.',
		checkpoint:
			'Produce two saliency maps for one classifier and test both after randomizing its weights.',
		readings: [
			'zeiler-fergus',
			'saliency-maps',
			'grad-cam',
			'network-dissection',
			'feature-visualization',
			'tcav',
			'sanity-checks',
			'gan-dissection'
		],
		core: ['zeiler-fergus', 'feature-visualization', 'grad-cam', 'sanity-checks', 'tcav']
	},
	{
		id: 'probing',
		title: 'Probing and attribution',
		level: 'Foundations',
		before: 'Linear classifiers, held-out evaluation, attention, and hidden representations.',
		goal: 'Input attribution, local surrogates, decoding information from layers, controlling probe capacity, and the limits of attention weights.',
		checkpoint:
			'Probe every layer of a small model and report real-task accuracy beside a control task.',
		readings: [
			'lrp',
			'lime',
			'shap',
			'linear-probes',
			'integrated-gradients',
			'attention-not-explanation',
			'structural-probe',
			'control-tasks',
			'logit-lens',
			'tuned-lens',
			'patchscopes'
		],
		core: ['lime', 'shap', 'linear-probes', 'control-tasks', 'logit-lens']
	},
	{
		id: 'circuits',
		title: 'Features, circuits, and superposition',
		level: 'Foundations',
		before: 'Matrix products, transformer blocks, attention heads, and the residual stream.',
		goal: 'Reading algorithms from weights, induction, task circuits, and storing more features than dimensions.',
		checkpoint:
			'Train a two-layer attention-only transformer on repeated sequences and identify its induction heads.',
		readings: [
			'circuits-zoom-in',
			'transformer-circuits',
			'induction-heads',
			'superposition',
			'ioi',
			'grokking-progress',
			'bidirectional-induction'
		],
		core: ['circuits-zoom-in', 'transformer-circuits', 'induction-heads', 'superposition', 'ioi']
	},
	{
		id: 'causal',
		title: 'Causal methods',
		level: 'Foundations',
		before: 'Circuits, probing, counterfactual inputs, and basic causal inference.',
		goal: 'Activation patching, interchange interventions, localization, editing, and automated circuit search.',
		checkpoint:
			'State a hypothesis, choose a counterfactual input, patch one state, and report the effect with two metrics.',
		readings: [
			'causal-mediation',
			'causal-abstraction',
			'rome',
			'das',
			'patching-practice',
			'hydra-effect',
			'acdc'
		],
		core: ['causal-mediation', 'rome', 'patching-practice', 'causal-abstraction', 'hydra-effect']
	},
	{
		id: 'sparse',
		title: 'Sparse features and attribution graphs',
		level: 'Further study',
		before: 'Superposition, autoencoders, sparsity penalties, and activation patching.',
		goal: 'Sparse autoencoders, transcoders, feature-level circuits, and comparison with simple baselines.',
		checkpoint:
			'Train a sparse autoencoder on toy features with known directions, then on one layer of a small language model.',
		readings: [
			'sae-lm',
			'towards-monosemanticity',
			'scaling-monosemanticity',
			'topk-sae',
			'gemma-scope',
			'transcoders',
			'sparse-feature-circuits',
			'crosscoders',
			'circuit-tracing',
			'spd',
			'axbench',
			'sae-probing'
		],
		core: [
			'towards-monosemanticity',
			'scaling-monosemanticity',
			'topk-sae',
			'circuit-tracing',
			'axbench'
		]
	},
	{
		id: 'representations',
		title: 'Representations and steering in language models',
		level: 'Further study',
		before:
			'Transformer language models, linear probes, activation patching, and cosine similarity.',
		goal: 'Concepts as directions, task vectors, unsupervised truth probes, and control by adding or removing a direction.',
		checkpoint:
			'Extract one direction from paired prompts, then report its effect on the target behavior and on unrelated text.',
		readings: [
			'linear-representation',
			'function-vectors',
			'ccs',
			'repe',
			'refusal-direction',
			'persona-vectors'
		],
		core: ['linear-representation', 'repe', 'refusal-direction']
	},
	{
		id: 'mechanisms',
		title: 'Mechanisms and world state in language models',
		level: 'Further study',
		before: 'Circuits, causal methods, sparse features, and linear representations.',
		goal: 'Factual memory, tracked state, belief tracking, geometric computation, and case studies in a large model.',
		checkpoint:
			'Decode a state that changes during a short text, edit it once, and check every answer that should change.',
		readings: [
			'rnn-cells',
			'ffn-memories',
			'othello-gpt',
			'othello-linear',
			'lookbacks',
			'llm-biology',
			'counting-manifolds'
		],
		core: ['othello-gpt', 'lookbacks', 'llm-biology']
	},
	{
		id: 'self-explanation',
		title: 'Explanations written by models',
		level: 'Further study',
		before: 'Language-model prompting, activation patching, and correlation.',
		goal: 'Automated labels for neurons, faithfulness of written reasoning, and natural-language readouts of activations.',
		checkpoint:
			'Take one explanation written by a model, derive a prediction from it, and test that prediction by intervention.',
		readings: [
			'neuron-explanations',
			'unfaithful-cot',
			'cot-faithfulness',
			'natural-language-autoencoders',
			'global-workspace'
		],
		core: ['neuron-explanations', 'cot-faithfulness', 'natural-language-autoencoders']
	},
	{
		id: 'training',
		title: 'Training data, development, and shared representations',
		level: 'Further study',
		before: 'Gradient-based training, Hessians, probing, and representation similarity.',
		goal: 'Which data shaped a behavior, how structure forms during training, and whether different networks learn similar representations.',
		checkpoint:
			'Train two small models from different seeds, compare their layers with CKA, and find when a chosen ability appears.',
		readings: [
			'influence-functions',
			'syntax-acquisition',
			'loss-degeneracy',
			'cka',
			'platonic-representation'
		],
		core: ['influence-functions', 'syntax-acquisition', 'cka', 'platonic-representation']
	},
	{
		id: 'vision',
		title: 'Vision transformers and vision-language models',
		level: 'Further study',
		before:
			'Vision transformers, contrastive image-text training, and residual-stream decomposition.',
		goal: 'Relevance propagation, token artifacts, head-level text descriptions, and visual tokens in language models.',
		checkpoint:
			'Remove object tokens and matched random tokens from a vision-language model and compare the effect.',
		readings: [
			'transformer-relevance',
			'multimodal-neurons',
			'registers',
			'clip-decomposition',
			'vlm-visual-tokens'
		],
		core: ['transformer-relevance', 'registers', 'clip-decomposition', 'vlm-visual-tokens']
	},
	{
		id: 'diffusion',
		title: 'Inside image diffusion models',
		level: 'Further study',
		before: 'Denoising diffusion, U-Nets, cross-attention, probing, and causal tracing.',
		goal: 'Attention maps, semantic directions, scene geometry, correspondence, and where visual knowledge is held.',
		checkpoint:
			'Probe one scene property across timesteps, then intervene on it and test whether the image follows.',
		readings: [
			'prompt-to-prompt',
			'daam',
			'h-space',
			'dift',
			'ldm-scene',
			't2i-knowledge',
			'concept-attention'
		],
		core: ['prompt-to-prompt', 'daam', 'h-space', 'ldm-scene', 'concept-attention']
	},
	{
		id: 'diffusion-features',
		title: 'Sparse features and circuits in diffusion',
		level: 'Research',
		before:
			'Image diffusion internals, sparse autoencoders, transcoders, and diffusion transformers.',
		goal: 'Concept formation over denoising steps, feature interventions, their failure modes, and cross-modal circuits.',
		checkpoint:
			'Compare a feature’s quality as a detector with its quality as a control, using the same images and seeds.',
		readings: [
			'sdxl-sae',
			'saeuron',
			'diffusion-concepts',
			'look-dont-touch',
			'diffract',
			'd-scope',
			'diffusion-oracle'
		],
		core: ['sdxl-sae', 'diffusion-concepts', 'look-dont-touch']
	},
	{
		id: 'video',
		title: 'Video models and world state',
		level: 'Research',
		before: 'Video transformers, video diffusion, probing, interventions, and simple mechanics.',
		goal: 'Spatiotemporal concepts, motion localization, physical variables, and why generated motion can break physical rules.',
		checkpoint:
			'Build a toy video world with a hidden object and separate behavioral success from evidence of an internal state.',
		readings: [
			'vtcd',
			'physical-law',
			'intuitive-physics',
			'video-attention',
			'difftrack',
			'video-physics-emergence',
			'motion-maps',
			'motion-heads',
			'motion-unlearning',
			'invisible-physics',
			'video-physics-attention',
			'rollout-faith'
		],
		core: ['physical-law', 'vtcd', 'video-attention', 'difftrack', 'video-physics-emergence']
	}
];
export const interpretabilityPreparation = [
	{
		title: 'A Primer on the Inner Workings of Transformer-based Language Models',
		url: 'https://arxiv.org/abs/2405.00208',
		note: 'Javier Ferrando et al., 2024. A concise technical introduction to interpretability methods and known mechanisms.'
	},
	{
		title:
			'A Practical Review of Mechanistic Interpretability for Transformer-Based Language Models',
		url: 'https://arxiv.org/abs/2407.02646',
		note: 'Daking Rai et al., 2024. A task-based guide to methods, evaluation, and findings for newcomers.'
	}
];

// Newest first.
export const interpretabilitySurveys = [
	{
		title:
			'Sparse Autoencoders for Mechanistic Interpretability in NLP: A Critical Survey of Recoverability, Interpretability, and Utility',
		url: 'https://arxiv.org/abs/2610.20139',
		note: 'Salima Lamsiyah et al., October 2026. Reviews 138 studies and compares evidence for and against sparse autoencoders.'
	},
	{
		title:
			'World Model Interpretability: From Decoding Representations to Understanding Latent Worlds',
		url: 'https://arxiv.org/abs/2610.25296',
		note: 'Jize Wang et al., October 2026. A perspective paper on moving from decoding latent states to testing how they drive prediction.'
	},
	{
		title:
			'Towards Intrinsic Interpretability of Large Language Models: A Survey of Design Principles and Architectures',
		url: 'https://arxiv.org/abs/2604.16042',
		note: 'Yutong Gao et al., April 2026. Five ways to build transparency into language models.'
	},
	{
		title: 'A Mechanistic View on Video Generation as World Models: State and Dynamics',
		url: 'https://arxiv.org/abs/2601.17067',
		note: 'Luozhou Wang et al., January 2026. How video models build state and model dynamics; more about architecture than interpretability.'
	},
	{
		title:
			'Locate, Steer, and Improve: A Practical Survey of Actionable Mechanistic Interpretability in Large Language Models',
		url: 'https://arxiv.org/abs/2601.14004',
		note: 'Hengyuan Zhang et al., January 2026. Methods for locating mechanisms and using them to change models.'
	},
	{
		title:
			'Towards a Mechanistic Understanding of Large Reasoning Models: A Survey of Training, Inference, and Failures',
		url: 'https://arxiv.org/abs/2601.19928',
		note: 'Yi Hu et al., January 2026. Training dynamics, reasoning mechanisms, and unintended behavior.'
	},
	{
		title: 'A Review of Developmental Interpretability in Large Language Models',
		url: 'https://arxiv.org/abs/2508.15841',
		note: 'Ihor Kendiukhov, August 2025. How circuits, knowledge, and abilities form during training.'
	},
	{
		title: 'A Survey on Interpretability in Visual Recognition',
		url: 'https://arxiv.org/abs/2507.11099',
		note: 'Qiyang Wan et al., July 2025. Explanation methods and evaluation for visual recognition models.'
	},
	{
		title:
			'A Survey on Sparse Autoencoders: Interpreting the Internal Mechanisms of Large Language Models',
		url: 'https://arxiv.org/abs/2503.05613',
		note: 'Dong Shu et al., March 2025. Architectures, training, feature explanation, and evaluation.'
	},
	{
		title: 'Representation Engineering for Large-Language Models: Survey and Research Challenges',
		url: 'https://arxiv.org/abs/2502.17601',
		note: 'Lukasz Bartoszcze et al., February 2025. Reading and editing concept representations, with their risks.'
	},
	{
		title: 'A Survey on Mechanistic Interpretability for Multi-Modal Foundation Models',
		url: 'https://arxiv.org/abs/2502.17516',
		note: 'Zihao Lin et al., February 2025. From language-model methods to vision-language and text-to-image models.'
	},
	{
		title: 'Open Problems in Mechanistic Interpretability',
		url: 'https://arxiv.org/abs/2501.16496',
		note: 'Lee Sharkey et al., January 2025. Limits of current methods and open research questions.'
	},
	{
		title:
			'The Quest for the Right Mediator: Surveying Mechanistic Interpretability Through the Lens of Causal Mediation Analysis',
		url: 'https://arxiv.org/abs/2408.01416',
		note: 'Aaron Mueller et al., August 2024. Organizes the field by the causal units that each method studies.'
	},
	{
		title: 'Mechanistic Interpretability for AI Safety: A Review',
		url: 'https://arxiv.org/abs/2404.14082',
		note: 'Leonard Bereska and Efstratios Gavves, April 2024. Core concepts, causal methods, and links to AI safety.'
	}
];
