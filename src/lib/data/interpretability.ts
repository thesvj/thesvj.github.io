import type { Timeline } from './timelines';

// Entries are dated by first public release, so preprints precede their conference versions.
export const interpretabilityTimeline: Timeline = {
	slug: 'interpretability',
	title: 'Interpretability',
	description:
		'Works on understanding what neural networks represent and compute, from vision and language models to image and video generation.',
	reviewedAt: '2026-12-22',
	scope:
		'Selected research from 2013–2026: visual explanations, probing, causal methods, circuits, sparse features, language and vision models, image diffusion, and video models. Years refer to the first public version.',
	entries: [
		{
			id: 'zeiler-fergus',
			year: 2013,
			label: 'Deconvolutional visualization',
			theme: 'Visual explanations',
			authors: 'Matthew D. Zeiler & Rob Fergus',
			title: 'Visualizing and Understanding Convolutional Networks',
			url: 'https://arxiv.org/abs/1311.2901',
			contribution:
				'Projected intermediate convolutional activations back to image space and used layer ablations to study what each part of the classifier contributes.',
			impact:
				'Showed that looking inside a network can guide design: the analysis led to a better ImageNet architecture.',
			exercise:
				'Occlude patches of an image one at a time and map how the class score of a small CNN changes.',
			caveat:
				'A visualization shows what is consistent with an activation, not proof of what the network uses for its decision.'
		},
		{
			id: 'saliency-maps',
			year: 2013,
			label: 'Gradient saliency maps',
			theme: 'Visual explanations',
			authors: 'Karen Simonyan, Andrea Vedaldi & Andrew Zisserman',
			title:
				'Deep Inside Convolutional Networks: Visualising Image Classification Models and Saliency Maps',
			url: 'https://arxiv.org/abs/1312.6034',
			contribution:
				'Used the gradient of a class score with respect to the input to generate class images and image-specific saliency maps.',
			impact:
				'Made the input gradient a basic tool for attribution and related it to deconvolutional visualization.',
			exercise:
				'Compute the input gradient of a linear classifier by hand, then compare it with the saliency map of a small CNN.',
			caveat:
				'Gradients describe local sensitivity. They can be noisy and can miss features whose effect has saturated.'
		},
		{
			id: 'linear-probes',
			year: 2016,
			label: 'Linear classifier probes',
			theme: 'Probing & attribution',
			authors: 'Guillaume Alain & Yoshua Bengio',
			title: 'Understanding Intermediate Layers Using Linear Classifier Probes',
			url: 'https://arxiv.org/abs/1610.01644',
			contribution:
				'Trained independent linear classifiers on each layer to measure how linearly separable the target classes are at that depth.',
			impact:
				'Gave a simple layer-by-layer measurement that is still the usual first test for whether information is present in a representation.',
			exercise:
				'Train a probe on every layer of a small MLP and plot accuracy against depth, with an untrained network as the baseline.',
			caveat:
				'A successful probe shows that information can be decoded. It does not show that the model uses that information.'
		},
		{
			id: 'grad-cam',
			year: 2016,
			label: 'Grad-CAM',
			theme: 'Visual explanations',
			authors: 'Ramprasaath R. Selvaraju et al.',
			title: 'Grad-CAM: Visual Explanations from Deep Networks via Gradient-based Localization',
			url: 'https://arxiv.org/abs/1610.02391',
			contribution:
				'Weighted the final convolutional feature maps by pooled class gradients to produce a coarse class-specific heatmap.',
			impact:
				'Applied to many CNN-based models, including captioning and question answering, without changing or retraining the architecture.',
			exercise:
				'Implement Grad-CAM with one forward hook and one backward hook, then compare maps for two classes on the same image.',
			caveat:
				'The map has the low resolution of the chosen layer, and a plausible heatmap is not evidence of a faithful explanation.'
		},
		{
			id: 'integrated-gradients',
			year: 2017,
			label: 'Integrated gradients',
			theme: 'Probing & attribution',
			authors: 'Mukund Sundararajan, Ankur Taly & Qiqi Yan',
			title: 'Axiomatic Attribution for Deep Networks',
			url: 'https://arxiv.org/abs/1703.01365',
			contribution:
				'Defined attribution by integrating gradients along a path from a baseline input, motivated by sensitivity and implementation-invariance axioms.',
			impact:
				'Moved attribution from visual appeal towards stated properties that a method should satisfy.',
			exercise:
				'Check numerically that attributions sum to the difference between the output at the input and at the baseline.',
			caveat:
				'Results depend on the baseline and path. Satisfying the axioms does not make an attribution causal.'
		},
		{
			id: 'network-dissection',
			year: 2017,
			label: 'Network Dissection',
			theme: 'Visual explanations',
			authors: 'David Bau, Bolei Zhou, Aditya Khosla, Aude Oliva & Antonio Torralba',
			title: 'Network Dissection: Quantifying Interpretability of Deep Visual Representations',
			url: 'https://arxiv.org/abs/1704.05796',
			contribution:
				'Scored how well individual hidden units align with labelled visual concepts such as objects, parts, textures, and colors.',
			impact:
				'Turned unit interpretability into a quantity that can be compared across layers, architectures, and training tasks.',
			exercise:
				'Threshold one channel’s activation maps and compute intersection-over-union with a segmentation mask.',
			caveat:
				'Only concepts in the labelled dataset can be found, and concepts spread over many units are missed.'
		},
		{
			id: 'feature-visualization',
			year: 2017,
			label: 'Feature visualization',
			theme: 'Visual explanations',
			authors: 'Chris Olah, Alexander Mordvintsev & Ludwig Schubert',
			title: 'Feature Visualization',
			url: 'https://distill.pub/2017/feature-visualization/',
			contribution:
				'Studied how to optimize inputs that activate neurons, channels, or layers, and how regularization and diversity affect the result.',
			impact:
				'Made optimization-based images a practical way to form hypotheses about what a unit responds to.',
			exercise:
				'Maximize one channel of a pretrained CNN from noise, with and without small random image shifts.',
			caveat:
				'Optimized images are shaped by the regularizer. Check hypotheses against real dataset examples and interventions.'
		},
		{
			id: 'tcav',
			year: 2017,
			label: 'Concept activation vectors',
			theme: 'Visual explanations',
			authors: 'Been Kim et al.',
			title:
				'Interpretability Beyond Feature Attribution: Quantitative Testing with Concept Activation Vectors (TCAV)',
			url: 'https://arxiv.org/abs/1711.11279',
			contribution:
				'Represented a user-defined concept as a direction in activation space and used directional derivatives to test its effect on a class score.',
			impact:
				'Allowed questions in human terms, such as how sensitive a zebra prediction is to stripes.',
			exercise:
				'Fit a concept direction from positive and random examples, then repeat with different random sets to test stability.',
			caveat:
				'The answer depends on the chosen concept examples, the layer, and whether the concept is close to linear.'
		},
		{
			id: 'sanity-checks',
			year: 2018,
			label: 'Sanity checks for saliency maps',
			theme: 'Visual explanations',
			authors: 'Julius Adebayo et al.',
			title: 'Sanity Checks for Saliency Maps',
			url: 'https://arxiv.org/abs/1810.03292',
			contribution:
				'Tested whether saliency maps change when model weights or training labels are randomized.',
			impact:
				'Found that some popular methods behave independently of the model and the data, so visual assessment alone can mislead.',
			exercise:
				'Randomize a trained CNN from the top layer down and measure how similar its saliency maps remain.',
			caveat:
				'Passing these tests is necessary for some uses but does not establish that a map is a correct explanation.'
		},
		{
			id: 'attention-not-explanation',
			year: 2019,
			label: 'Attention as explanation',
			theme: 'Probing & attribution',
			authors: 'Sarthak Jain & Byron C. Wallace',
			title: 'Attention is not Explanation',
			url: 'https://arxiv.org/abs/1902.10186',
			contribution:
				'Compared attention weights with gradient-based importance and searched for different attention distributions that give the same prediction.',
			impact:
				'Showed that attention weights should not be treated as explanations without further evidence.',
			exercise:
				'Permute the attention weights of a small text classifier and record how much the output changes.',
			caveat:
				'The experiments cover standard attention modules in the NLP models of that time. A 2019 reply, “Attention is not not Explanation”, disputes parts of the setup.'
		},
		{
			id: 'control-tasks',
			year: 2019,
			label: 'Control tasks for probes',
			theme: 'Probing & attribution',
			authors: 'John Hewitt & Percy Liang',
			title: 'Designing and Interpreting Probes with Control Tasks',
			url: 'https://arxiv.org/abs/1909.03368',
			contribution:
				'Introduced tasks with random labels that only the probe can learn, and defined selectivity as the gap from real-task accuracy.',
			impact: 'Separated what a representation contains from what a powerful probe can memorize.',
			exercise:
				'Compare linear and MLP probes on a real label and on random labels fixed per token type.',
			caveat:
				'Selectivity controls for memorization by the probe. It still does not test whether the model uses the information.'
		},
		{
			id: 'circuits-zoom-in',
			year: 2020,
			label: 'Circuits in vision networks',
			theme: 'Features & circuits',
			authors:
				'Chris Olah, Nick Cammarata, Ludwig Schubert, Gabriel Goh, Michael Petrov & Shan Carter',
			title: 'Zoom In: An Introduction to Circuits',
			url: 'https://distill.pub/2020/circuits/zoom-in/',
			contribution:
				'Proposed studying networks through features, the circuits that connect them, and the possibility that similar ones recur across models.',
			impact:
				'Set out a research program for reading algorithms from weights, later extended to transformers.',
			exercise:
				'Trace the weights from two early curve or edge channels into one later channel and state a testable prediction.',
			caveat:
				'The claims are presented as hypotheses supported by case studies, not as laws that hold for every network.'
		},
		{
			id: 'transformer-relevance',
			year: 2020,
			label: 'Relevance propagation for transformers',
			theme: 'Vision & multimodal models',
			authors: 'Hila Chefer, Shir Gur & Lior Wolf',
			title: 'Transformer Interpretability Beyond Attention Visualization',
			url: 'https://arxiv.org/abs/2012.09838',
			contribution:
				'Propagated class-specific relevance through attention layers and skip connections while maintaining total relevance across layers.',
			impact:
				'Gave vision and text transformers an explanation method that uses more than raw attention maps.',
			exercise:
				'Compare raw attention, attention rollout, and relevance maps by removing the highest-ranked patches first.',
			caveat:
				'Perturbation scores can be affected by unnatural inputs, and the propagation rules are design choices.'
		},
		{
			id: 'ffn-memories',
			year: 2020,
			label: 'Feed-forward layers as memories',
			theme: 'Language model internals',
			authors: 'Mor Geva, Roei Schuster, Jonathan Berant & Omer Levy',
			title: 'Transformer Feed-Forward Layers Are Key-Value Memories',
			url: 'https://arxiv.org/abs/2012.14913',
			contribution:
				'Interpreted each feed-forward layer as keys that match input patterns and values that shift the output vocabulary distribution.',
			impact:
				'Gave a concrete role to the layers that hold most transformer parameters and informed later work on factual recall.',
			exercise:
				'Project one feed-forward value vector through the unembedding matrix and list its highest-scoring tokens.',
			caveat:
				'Many keys match several patterns, and the vocabulary view is clearer in upper layers than in lower ones.'
		},
		{
			id: 'causal-abstraction',
			year: 2021,
			label: 'Causal abstraction',
			theme: 'Causal methods',
			authors: 'Atticus Geiger, Hanson Lu, Thomas Icard & Christopher Potts',
			title: 'Causal Abstractions of Neural Networks',
			url: 'https://arxiv.org/abs/2106.02997',
			contribution:
				'Aligned neural representations with variables in a causal model and tested the alignment by swapping activations between inputs.',
			impact:
				'Gave a formal meaning to the claim that a network implements a given high-level algorithm.',
			exercise:
				'Train a small network to add three numbers, then test by interchange whether one hidden state stores the first partial sum.',
			caveat:
				'The method tests a hypothesis that you supply. A good match does not rule out other causal models that fit equally well.'
		},
		{
			id: 'transformer-circuits',
			year: 2021,
			label: 'Mathematical framework for transformer circuits',
			theme: 'Features & circuits',
			authors: 'Nelson Elhage et al.',
			title: 'A Mathematical Framework for Transformer Circuits',
			url: 'https://transformer-circuits.pub/2021/framework/index.html',
			contribution:
				'Rewrote small attention-only transformers as sums of paths through a shared residual stream, with separate query-key and output-value circuits.',
			impact:
				'Introduced the vocabulary used in much later circuit work, including head composition and the first description of induction heads.',
			exercise:
				'Write out the paths of a one-layer attention-only transformer and verify that their logit contributions sum to the output.',
			caveat:
				'The clean analysis covers attention-only models with at most two layers. MLP layers are much harder to treat this way.'
		},
		{
			id: 'rome',
			year: 2022,
			label: 'Causal tracing and ROME',
			theme: 'Causal methods',
			authors: 'Kevin Meng, David Bau, Alex Andonian & Yonatan Belinkov',
			title: 'Locating and Editing Factual Associations in GPT',
			url: 'https://arxiv.org/abs/2202.05262',
			contribution:
				'Restored individual hidden states in a corrupted run to locate states that matter for factual predictions, then edited an MLP weight matrix with a rank-one update.',
			impact:
				'Linked localization with editing and pointed to middle-layer MLPs at the subject tokens as important for factual recall.',
			exercise: 'Run causal tracing on one fact in GPT-2 and draw the layer-by-token heatmap.',
			caveat:
				'Tracing results depend on the corruption method, and later work questions whether localization predicts the best layer to edit.'
		},
		{
			id: 'prompt-to-prompt',
			year: 2022,
			label: 'Cross-attention control',
			theme: 'Image diffusion',
			authors: 'Amir Hertz et al.',
			title: 'Prompt-to-Prompt Image Editing with Cross Attention Control',
			url: 'https://arxiv.org/abs/2208.01626',
			contribution:
				'Observed that cross-attention maps tie prompt words to image layout, and edited images by controlling those maps during sampling.',
			impact:
				'Provided interventional evidence for the role of cross-attention in text-to-image diffusion.',
			exercise:
				'Generate one image, change a single prompt word, and compare results with and without injecting the original attention maps.',
			caveat:
				'Layout control is demonstrated in particular text-conditioned models. Joint-attention architectures need a different analysis.'
		},
		{
			id: 'superposition',
			year: 2022,
			label: 'Toy models of superposition',
			theme: 'Features & circuits',
			authors: 'Nelson Elhage et al.',
			title: 'Toy Models of Superposition',
			url: 'https://arxiv.org/abs/2209.10652',
			contribution:
				'Built small models that store more sparse features than they have dimensions, and mapped when this happens.',
			impact:
				'Explained how one neuron can respond to unrelated concepts and motivated sparse dictionary methods.',
			exercise:
				'Train a five-feature, two-dimensional toy autoencoder and plot the feature directions as sparsity increases.',
			caveat:
				'The features in the toy model are known and independent. Real networks need not satisfy these assumptions.'
		},
		{
			id: 'induction-heads',
			year: 2022,
			label: 'Induction heads',
			theme: 'Features & circuits',
			authors: 'Catherine Olsson et al.',
			title: 'In-context Learning and Induction Heads',
			url: 'https://arxiv.org/abs/2209.11895',
			contribution:
				'Studied attention heads that find an earlier occurrence of the current token and copy what followed it.',
			impact:
				'Connected a specific mechanism with a sudden improvement in in-context learning during training.',
			exercise:
				'Feed a repeated random token sequence to a small transformer and find heads that attend to the token after the previous match.',
			caveat:
				'Evidence is causal for small attention-only models but correlational for larger models with MLPs, as the authors state.'
		},
		{
			id: 'daam',
			year: 2022,
			label: 'Word-level attribution maps',
			theme: 'Image diffusion',
			authors: 'Raphael Tang et al.',
			title: 'What the DAAM: Interpreting Stable Diffusion Using Cross Attention',
			url: 'https://arxiv.org/abs/2210.04885',
			contribution:
				'Upscaled and aggregated cross-attention scores in Stable Diffusion to give a heatmap for each prompt word.',
			impact:
				'Provided an early attribution analysis of a large diffusion model, including how syntax and similar nouns affect generation.',
			exercise:
				'Aggregate the maps for one noun over layers and timesteps, then compare the result with a segmentation mask.',
			caveat:
				'Good overlap with an object does not by itself show that the attention caused the object to appear.'
		},
		{
			id: 'h-space',
			year: 2022,
			label: 'Semantic latent space in diffusion',
			theme: 'Image diffusion',
			authors: 'Mingi Kwon, Jaeseok Jeong & Youngjung Uh',
			title: 'Diffusion Models Already Have a Semantic Latent Space',
			url: 'https://arxiv.org/abs/2210.10960',
			contribution:
				'Identified the U-Net bottleneck, called h-space, as a place where shifts change image semantics in a frozen diffusion model.',
			impact:
				'Showed approximately linear and timestep-consistent editing directions inside pretrained diffusion models.',
			exercise:
				'Add one direction to the bottleneck activation at different timesteps and compare the size of the visible change.',
			caveat:
				'The study covers U-Net models on specific image domains. Diffusion transformers have no identical bottleneck.'
		},
		{
			id: 'othello-gpt',
			year: 2022,
			label: 'Emergent world representations',
			theme: 'Language model internals',
			authors: 'Kenneth Li et al.',
			title:
				'Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task',
			url: 'https://arxiv.org/abs/2210.13382',
			contribution:
				'Trained a GPT variant only on Othello move sequences, decoded the board state from its activations, and intervened on that state.',
			impact:
				'Provided a controlled test of whether a sequence model keeps an internal state of the process that generates its data.',
			exercise:
				'Train a small model on a simpler game, probe for the board, then edit one square and check whether the legal moves change.',
			caveat:
				'The result comes from a small synthetic world. It does not establish that general language models keep complete world models.'
		},
		{
			id: 'ioi',
			year: 2022,
			label: 'Indirect object identification circuit',
			theme: 'Features & circuits',
			authors: 'Kevin Wang, Alexandre Variengien, Arthur Conmy, Buck Shlegeris & Jacob Steinhardt',
			title:
				'Interpretability in the Wild: a Circuit for Indirect Object Identification in GPT-2 Small',
			url: 'https://arxiv.org/abs/2211.00593',
			contribution:
				'Explained one language behavior in GPT-2 small through 26 attention heads grouped into seven classes, using causal interventions.',
			impact:
				'Became a worked example of circuit analysis and proposed faithfulness, completeness, and minimality as tests.',
			exercise:
				'Patch each attention head between two prompts with swapped names and plot the change in logit difference.',
			caveat:
				'The circuit is specific to one task, one model, and one prompt distribution, and the authors report remaining gaps.'
		},
		{
			id: 'grokking-progress',
			year: 2023,
			label: 'Reverse-engineering grokking',
			theme: 'Features & circuits',
			authors: 'Neel Nanda, Lawrence Chan, Tom Lieberum, Jess Smith & Jacob Steinhardt',
			title: 'Progress Measures for Grokking via Mechanistic Interpretability',
			url: 'https://arxiv.org/abs/2301.05217',
			contribution:
				'Recovered the Fourier-based algorithm that small transformers learn for modular addition, then used it to define continuous progress measures.',
			impact:
				'Showed that a sudden change in test accuracy can hide gradual formation of a mechanism.',
			exercise:
				'Train a one-layer transformer on modular addition and plot the Fourier spectrum of its embedding matrix.',
			caveat:
				'Modular addition has a clean known structure. Natural tasks rarely allow such a complete description.'
		},
		{
			id: 'tuned-lens',
			year: 2023,
			label: 'Tuned lens',
			theme: 'Probing & attribution',
			authors: 'Nora Belrose et al.',
			title: 'Eliciting Latent Predictions from Transformers with the Tuned Lens',
			url: 'https://arxiv.org/abs/2303.08112',
			contribution:
				'Trained an affine map for each layer so that intermediate hidden states can be decoded into vocabulary distributions.',
			impact:
				'Improved on the logit lens, which applies the final decoder directly and can be brittle.',
			exercise:
				'Compare logit-lens and tuned-lens predictions layer by layer using KL divergence from the final output.',
			caveat:
				'The learned map can add its own bias. A decoded prediction is a view of a state, not a full account of the computation.'
		},
		{
			id: 'acdc',
			year: 2023,
			label: 'Automated circuit discovery',
			theme: 'Causal methods',
			authors:
				'Arthur Conmy, Augustine N. Mavor-Parker, Aengus Lynch, Stefan Heimersheim & Adrià Garriga-Alonso',
			title: 'Towards Automated Circuit Discovery for Mechanistic Interpretability',
			url: 'https://arxiv.org/abs/2304.14997',
			contribution:
				'Described a common circuit-analysis workflow and automated the step that removes unimportant edges from the computational graph.',
			impact:
				'Reduced manual search and recovered component types found by earlier human analysis.',
			exercise:
				'Prune edges of a two-layer toy transformer at several thresholds and plot circuit size against task performance.',
			caveat:
				'The found circuit depends on the metric, dataset, and threshold. Explaining what the parts do still needs human analysis.'
		},
		{
			id: 'dift',
			year: 2023,
			label: 'Correspondence in diffusion features',
			theme: 'Image diffusion',
			authors: 'Luming Tang, Menglin Jia, Qianqian Wang, Cheng Perng Phoo & Bharath Hariharan',
			title: 'Emergent Correspondence from Image Diffusion',
			url: 'https://arxiv.org/abs/2306.03881',
			contribution:
				'Extracted intermediate features from pretrained diffusion models and matched points between real images by feature similarity.',
			impact:
				'Showed that generative training alone can produce features useful for semantic, geometric, and temporal correspondence.',
			exercise:
				'Match ten labelled points between two images at several layers and noise levels, and tabulate the error.',
			caveat:
				'Useful features show that information is available. They do not show how the model uses it when generating.'
		},
		{
			id: 'ldm-scene',
			year: 2023,
			label: 'Scene representations in latent diffusion',
			theme: 'Image diffusion',
			authors: 'Yida Chen, Fernanda Viégas & Martin Wattenberg',
			title: 'Beyond Surface Statistics: Scene Representations in a Latent Diffusion Model',
			url: 'https://arxiv.org/abs/2306.05720',
			contribution:
				'Used linear probes to find depth and foreground information inside a latent diffusion model, then intervened on those representations.',
			impact:
				'Combined decoding with causal tests and found geometry early in denoising, before the image is easy to read.',
			exercise:
				'Probe for foreground position at each denoising step, then move the represented foreground and inspect the output.',
			caveat:
				'The evidence concerns simple depth and foreground structure, not a full 3D model of the scene.'
		},
		{
			id: 'sae-lm',
			year: 2023,
			label: 'Sparse autoencoders for language models',
			theme: 'Sparse features',
			authors: 'Hoagy Cunningham, Aidan Ewart, Logan Riggs, Robert Huben & Lee Sharkey',
			title: 'Sparse Autoencoders Find Highly Interpretable Features in Language Models',
			url: 'https://arxiv.org/abs/2309.08600',
			contribution:
				'Trained sparse autoencoders on language-model activations to find an overcomplete set of feature directions.',
			impact:
				'Reported features more interpretable than those from alternative decompositions, and used them to localize behavior on a known task.',
			exercise:
				'Generate data from known sparse features, train a sparse autoencoder, and measure how many true directions it recovers.',
			caveat:
				'Automated interpretability scores are imperfect, and reconstruction leaves an unexplained residual.'
		},
		{
			id: 'patching-practice',
			year: 2023,
			label: 'Activation patching practice',
			theme: 'Causal methods',
			authors: 'Fred Zhang & Neel Nanda',
			title:
				'Towards Best Practices of Activation Patching in Language Models: Metrics and Methods',
			url: 'https://arxiv.org/abs/2309.16042',
			contribution:
				'Compared evaluation metrics and corruption methods for activation patching across localization and circuit-discovery settings.',
			impact:
				'Showed that these choices can change the conclusion, and gave recommendations for more reliable experiments.',
			exercise:
				'Repeat one patching experiment with noise and with swapped tokens, using both probability and logit difference.',
			caveat:
				'Recommendations come from language-model tasks and may need checking before use in vision or diffusion models.'
		},
		{
			id: 'registers',
			year: 2023,
			label: 'Registers in vision transformers',
			theme: 'Vision & multimodal models',
			authors: 'Timothée Darcet, Maxime Oquab, Julien Mairal & Piotr Bojanowski',
			title: 'Vision Transformers Need Registers',
			url: 'https://arxiv.org/abs/2309.16588',
			contribution:
				'Traced artifacts in feature maps to high-norm background tokens that the model reuses for internal computation, and added extra tokens for that role.',
			impact:
				'Showed how an interpretability finding can lead to a simple architectural change and cleaner attention maps.',
			exercise:
				'Plot the norms of patch tokens in a pretrained ViT and locate the outliers on the image.',
			caveat:
				'Whether artifacts appear depends on model size and training. Clean attention maps are still not complete explanations.'
		},
		{
			id: 'repe',
			year: 2023,
			label: 'Representation engineering',
			theme: 'Language model internals',
			authors: 'Andy Zou et al.',
			title: 'Representation Engineering: A Top-Down Approach to AI Transparency',
			url: 'https://arxiv.org/abs/2310.01405',
			contribution:
				'Read and controlled high-level concepts through directions in population activity rather than single neurons or circuits.',
			impact:
				'Organized reading and steering methods into one approach and applied them to topics such as honesty.',
			exercise:
				'Find a sentiment direction from paired sentences, then test both reading accuracy and steering on new text.',
			caveat:
				'A direction can mix several related concepts, and steering can reduce general output quality.'
		},
		{
			id: 'towards-monosemanticity',
			year: 2023,
			label: 'Dictionary learning on a transformer',
			theme: 'Sparse features',
			authors: 'Trenton Bricken et al.',
			title: 'Towards Monosemanticity: Decomposing Language Models With Dictionary Learning',
			url: 'https://transformer-circuits.pub/2023/monosemantic-features/index.html',
			contribution:
				'Used a sparse autoencoder to extract many interpretable features from the MLP layer of a one-layer transformer.',
			impact:
				'Offered detailed evidence that learned features can be better units of analysis than neurons.',
			exercise:
				'Take one learned feature, inspect examples at low as well as high activation, and write a description that could be wrong.',
			caveat:
				'The main study uses a one-layer model. There is no ground truth for the correct number of features.'
		},
		{
			id: 'clip-decomposition',
			year: 2023,
			label: 'Decomposing CLIP with text',
			theme: 'Vision & multimodal models',
			authors: 'Yossi Gandelsman, Alexei A. Efros & Jacob Steinhardt',
			title: 'Interpreting CLIP’s Image Representation via Text-Based Decomposition',
			url: 'https://arxiv.org/abs/2310.05916',
			contribution:
				'Wrote the CLIP image embedding as a sum over layers, heads, and patches, and described those parts using text embeddings.',
			impact:
				'Found property-specific heads and used the analysis to remove spurious features and segment images.',
			exercise:
				'Decompose one image embedding by attention head and find the text descriptions closest to each part.',
			caveat:
				'The decomposition covers direct effects on the output. Effects passed through later layers need separate analysis.'
		},
		{
			id: 't2i-knowledge',
			year: 2023,
			label: 'Tracing knowledge in text-to-image models',
			theme: 'Image diffusion',
			authors: 'Samyadeep Basu, Nanxuan Zhao, Vlad Morariu, Soheil Feizi & Varun Manjunatha',
			title: 'Localizing and Editing Knowledge in Text-to-Image Generative Models',
			url: 'https://arxiv.org/abs/2310.13730',
			contribution:
				'Adapted causal mediation analysis to the U-Net and text encoder of text-to-image diffusion models.',
			impact:
				'Found attribute knowledge distributed across the U-Net but concentrated in one early state of the CLIP text encoder.',
			exercise:
				'Corrupt the prompt embedding, restore one U-Net block at a time, and measure recovery of the image attribute.',
			caveat:
				'The text-encoder result concerns CLIP-conditioned models and need not hold for models with other text encoders.'
		},
		{
			id: 'function-vectors',
			year: 2023,
			label: 'Function vectors',
			theme: 'Language model internals',
			authors:
				'Eric Todd, Millicent L. Li, Arnab Sen Sharma, Aaron Mueller, Byron C. Wallace & David Bau',
			title: 'Function Vectors in Large Language Models',
			url: 'https://arxiv.org/abs/2310.15213',
			contribution:
				'Found that a small number of attention heads carry a compact vector representing the task shown by in-context examples.',
			impact:
				'Showed causally that adding this vector can trigger the task in new contexts, including without examples.',
			exercise:
				'Average head outputs over antonym prompts, add the vector to a zero-shot prompt, and measure accuracy.',
			caveat:
				'The study uses simple input-output tasks, and vector addition composes tasks only to some extent.'
		},
		{
			id: 'vtcd',
			year: 2024,
			label: 'Concept discovery in video transformers',
			theme: 'Video models',
			authors: 'Matthew Kowal et al.',
			title: 'Understanding Video Transformers via Universal Concept Discovery',
			url: 'https://arxiv.org/abs/2401.10831',
			contribution:
				'Discovered spatiotemporal concepts in video transformer representations without labels and ranked their importance to the output.',
			impact:
				'Extended concept-based analysis from images to video and found mechanisms shared across differently trained models.',
			exercise:
				'Cluster features from a short clip into space-time regions, then remove one cluster and measure the change in prediction.',
			caveat:
				'Clusters still need human interpretation, and similar-looking concepts in two models may be used differently.'
		},
		{
			id: 'sparse-feature-circuits',
			year: 2024,
			label: 'Sparse feature circuits',
			theme: 'Sparse features',
			authors:
				'Samuel Marks, Can Rager, Eric J. Michaud, Yonatan Belinkov, David Bau & Aaron Mueller',
			title:
				'Sparse Feature Circuits: Discovering and Editing Interpretable Causal Graphs in Language Models',
			url: 'https://arxiv.org/abs/2403.19647',
			contribution:
				'Built causal graphs whose nodes are sparse autoencoder features instead of neurons or attention heads.',
			impact:
				'Connected feature discovery with circuits and used human judgment of features to improve classifier generalization.',
			exercise:
				'Rank features by estimated effect on one logit difference, then ablate the top features to check the estimate.',
			caveat:
				'Circuits inherit autoencoder errors, and fast linear estimates of effects can disagree with real interventions.'
		},
		{
			id: 'topk-sae',
			year: 2024,
			label: 'Scaling and evaluating sparse autoencoders',
			theme: 'Sparse features',
			authors: 'Leo Gao et al.',
			title: 'Scaling and Evaluating Sparse Autoencoders',
			url: 'https://arxiv.org/abs/2406.04093',
			contribution:
				'Used a top-k activation to set sparsity directly, reduced dead latents, and studied scaling up to 16 million latents on GPT-4 activations.',
			impact:
				'Provided practical training methods and evaluation metrics beyond reconstruction error.',
			exercise:
				'Train top-k and L1 autoencoders on the same activations and compare error at matched sparsity.',
			caveat:
				'Better scores on these metrics do not guarantee that the learned features are the units the model computes with.'
		},
		{
			id: 'refusal-direction',
			year: 2024,
			label: 'A single direction for refusal',
			theme: 'Language model internals',
			authors: 'Andy Arditi et al.',
			title: 'Refusal in Language Models Is Mediated by a Single Direction',
			url: 'https://arxiv.org/abs/2406.11717',
			contribution:
				'Identified a one-dimensional subspace that mediates refusal in 13 open chat models, with tests by both removal and addition.',
			impact:
				'Gave a clear example of a high-level behavior controlled by a simple internal structure, and exposed how fragile safety tuning can be.',
			exercise:
				'Compute a difference-in-means direction for a harmless style attribute, then test it by adding and by removing it.',
			caveat:
				'The result covers the studied chat models. One effective direction does not mean the whole behavior is one-dimensional.'
		},
		{
			id: 'transcoders',
			year: 2024,
			label: 'Transcoders',
			theme: 'Sparse features',
			authors: 'Jacob Dunefsky, Philippe Chlenski & Neel Nanda',
			title: 'Transcoders Find Interpretable LLM Feature Circuits',
			url: 'https://arxiv.org/abs/2406.11944',
			contribution:
				'Trained wide sparse layers to imitate MLP sublayers, so that connections between features can be read from weights.',
			impact:
				'Allowed circuit analysis through MLPs, separating input-dependent from input-invariant terms.',
			exercise:
				'Fit a transcoder to one MLP of a toy transformer and measure the loss when it replaces the original layer.',
			caveat:
				'A transcoder approximates input-output behavior and may compute it differently from the original MLP.'
		},
		{
			id: 'vlm-visual-tokens',
			year: 2024,
			label: 'Visual tokens in vision-language models',
			theme: 'Vision & multimodal models',
			authors: 'Clement Neo, Luke Ong, Philip Torr, Mor Geva, David Krueger & Fazl Barez',
			title: 'Towards Interpreting Visual Information Processing in Vision-Language Models',
			url: 'https://arxiv.org/abs/2410.07149',
			contribution:
				'Studied where LLaVA keeps object information, how visual tokens change over layers, and how they reach the final prediction.',
			impact:
				'Found that object information is localized to its image tokens and that these tokens become more readable in vocabulary space with depth.',
			exercise:
				'Remove the tokens covering an object, then remove an equal number of random tokens, and compare the answers.',
			caveat:
				'The analysis focuses on LLaVA. Other ways of joining vision and language can behave differently.'
		},
		{
			id: 'sdxl-sae',
			year: 2024,
			label: 'Sparse autoencoders for text-to-image models',
			theme: 'Image diffusion',
			authors: 'Viacheslav Surkov et al.',
			title: 'One-Step is Enough: Sparse Autoencoders for Text-to-Image Diffusion Models',
			url: 'https://arxiv.org/abs/2410.22366',
			contribution:
				'Trained sparse autoencoders on transformer-block updates in one-step SDXL Turbo and tested individual features by intervention.',
			impact:
				'Found interpretable features and block specialization that carried over to multi-step sampling and the SDXL base model.',
			exercise:
				'Turn one feature on in a chosen image region and compare the edit across several blocks.',
			caveat:
				'Evidence comes from the SDXL family of U-Net models. Editing success depends on feature and strength selection.'
		},
		{
			id: 'physical-law',
			year: 2024,
			label: 'Physical laws in video generation',
			theme: 'Video models',
			authors: 'Bingyi Kang et al.',
			title: 'How Far is Video Generation from World Model: A Physical Law Perspective',
			url: 'https://arxiv.org/abs/2411.02385',
			contribution:
				'Trained video diffusion models on a 2D physics simulator and tested in-distribution, combinatorial, and out-of-distribution generalization.',
			impact:
				'Found failure outside the training distribution and behavior closer to copying similar cases than to applying general rules.',
			exercise:
				'Train a small predictor on balls moving at limited speeds and test it on unseen speeds.',
			caveat:
				'This is mainly a behavioral study in a simple simulator. It does not identify the internal mechanism behind the failures.'
		},
		{
			id: 'axbench',
			year: 2025,
			label: 'AxBench',
			theme: 'Sparse features',
			authors: 'Zhengxuan Wu et al.',
			title: 'AxBench: Steering LLMs? Even Simple Baselines Outperform Sparse Autoencoders',
			url: 'https://arxiv.org/abs/2501.17148',
			contribution:
				'Compared steering and concept-detection methods on Gemma 2 models with one benchmark.',
			impact:
				'Found prompting strongest for steering and simple difference-in-means strong for detection, with sparse autoencoders not competitive.',
			exercise:
				'Compare a difference-in-means direction with the best sparse feature on the same held-out concept labels.',
			caveat:
				'Results concern particular models, autoencoders, and tasks. They do not test every use of sparse features.'
		},
		{
			id: 'concept-attention',
			year: 2025,
			label: 'ConceptAttention',
			theme: 'Image diffusion',
			authors: 'Alec Helbling, Tuna Han Salih Meral, Ben Hoover, Pinar Yanardag & Duen Horng Chau',
			title: 'ConceptAttention: Diffusion Transformers Learn Highly Interpretable Features',
			url: 'https://arxiv.org/abs/2502.04320',
			contribution:
				'Reused the attention parameters of multimodal diffusion transformers to build concept embeddings and saliency maps without extra training.',
			impact:
				'Found that attention output space gives sharper concept maps than cross-attention weights, and applied the method to video generation as well.',
			exercise:
				'Compare maps from attention weights and attention outputs for the same concept using one segmentation mask.',
			caveat:
				'Accurate localization is not by itself causal evidence that the model uses the concept representation.'
		},
		{
			id: 'intuitive-physics',
			year: 2025,
			label: 'Intuitive physics from video prediction',
			theme: 'Video models',
			authors: 'Quentin Garrido et al.',
			title:
				'Intuitive Physics Understanding Emerges from Self-Supervised Pretraining on Natural Videos',
			url: 'https://arxiv.org/abs/2502.11831',
			contribution:
				'Tested video models with violation-of-expectation clips, using prediction error as a measure of surprise.',
			impact:
				'Found above-chance results for models that predict in a learned representation space, while pixel prediction and multimodal language models were closer to chance.',
			exercise:
				'Make paired toy clips with a possible and an impossible event, then compare a predictor’s error on each pair.',
			caveat:
				'Surprise is a behavioral measure. It does not show how object permanence or other properties are represented.'
		},
		{
			id: 'sae-probing',
			year: 2025,
			label: 'Testing sparse autoencoders by probing',
			theme: 'Sparse features',
			authors:
				'Subhash Kantamneni, Joshua Engels, Senthooran Rajamanoharan, Max Tegmark & Neel Nanda',
			title: 'Are Sparse Autoencoders Useful? A Case Study in Sparse Probing',
			url: 'https://arxiv.org/abs/2502.16681',
			contribution:
				'Tested whether sparse autoencoder features improve probing with scarce data, class imbalance, label noise, or covariate shift.',
			impact:
				'Found no consistent advantage over strong baselines and argued for evaluation on downstream tasks.',
			exercise:
				'Fit logistic regression on raw activations and on sparse features while reducing the number of training examples.',
			caveat:
				'The study addresses probing with current autoencoders and does not rule out value in other tasks.'
		},
		{
			id: 'circuit-tracing',
			year: 2025,
			label: 'Attribution graphs',
			theme: 'Sparse features',
			authors: 'Emmanuel Ameisen et al.',
			title: 'Circuit Tracing: Revealing Computational Graphs in Language Models',
			url: 'https://transformer-circuits.pub/2025/attribution-graphs/methods.html',
			contribution:
				'Replaced MLPs with cross-layer transcoders and traced feature-to-feature effects to build a graph for a single prompt.',
			impact:
				'Provided a method and validation tools for following multi-step computation in language models.',
			exercise:
				'Trace a short factual prompt, choose one intermediate feature, and predict the effect of suppressing it before running the test.',
			caveat:
				'Graphs describe a replacement model for one prompt. Error nodes and fixed attention patterns leave part of the computation unexplained.'
		},
		{
			id: 'llm-biology',
			year: 2025,
			label: 'Case studies in a production model',
			theme: 'Language model internals',
			authors: 'Jack Lindsey et al.',
			title: 'On the Biology of a Large Language Model',
			url: 'https://transformer-circuits.pub/2025/attribution-graphs/biology.html',
			contribution:
				'Applied attribution graphs to Claude 3.5 Haiku in case studies such as multi-step reasoning, planning in poems, and addition.',
			impact:
				'Showed the kinds of intermediate steps that can be found in a production model and checked with interventions.',
			exercise:
				'Pick one case study and list which claims rest on the graph alone and which are supported by an intervention.',
			caveat:
				'These are selected examples. They do not show that the same mechanism is used on every prompt.'
		},
		{
			id: 'video-attention',
			year: 2025,
			label: 'Attention in video diffusion',
			theme: 'Video models',
			authors: 'Bingyan Liu et al.',
			title: 'Understanding Attention Mechanism in Video Diffusion Models',
			url: 'https://arxiv.org/abs/2504.12027',
			contribution:
				'Perturbed spatial and temporal attention maps in text-to-video models and related their entropy to properties of the generated video.',
			impact:
				'Associated high-entropy maps with video quality and low-entropy maps with structure inside each frame.',
			exercise:
				'Replace one temporal attention map with a uniform or identity map and measure changes in motion and appearance separately.',
			caveat:
				'Large perturbations can push activations outside their normal range, so quality loss alone does not define a layer’s function.'
		},
		{
			id: 'diffusion-concepts',
			year: 2025,
			label: 'Concepts over denoising steps',
			theme: 'Image diffusion',
			authors: 'Berk Tinaz, Zalan Fabian & Mahdi Soltanolkotabi',
			title: 'Emergence and Evolution of Interpretable Concepts in Diffusion Models',
			url: 'https://arxiv.org/abs/2504.15473',
			contribution:
				'Tracked sparse autoencoder concepts through denoising and intervened at early, middle, and final stages.',
			impact:
				'Found that composition can be predicted and controlled early, style can be changed in the middle, and only small texture details change late.',
			exercise:
				'Apply the same intervention at three denoising stages and score layout and style changes separately.',
			caveat:
				'Stage boundaries were studied in a particular text-to-image model and depend on its noise schedule.'
		},
		{
			id: 'lookbacks',
			year: 2025,
			label: 'Lookbacks for belief tracking',
			theme: 'Language model internals',
			authors: 'Nikhil Prakash et al.',
			title: 'Language Models use Lookbacks to Track Beliefs',
			url: 'https://arxiv.org/abs/2505.14685',
			contribution:
				'Used causal analysis of simple stories to find a lookback mechanism that binds characters, objects, and states, then retrieves them when asked.',
			impact:
				'Gave a detailed account of how a language model can follow beliefs that differ between characters.',
			exercise:
				'Write two stories that differ only in the object order, swap one binding state, and predict which answer should follow.',
			caveat:
				'The dataset uses short, structured stories. Tracking in long natural text may use other mechanisms.'
		},
		{
			id: 'video-physics-emergence',
			year: 2026,
			label: 'Physics inside video encoders',
			theme: 'Video models',
			authors: 'Sonia Joseph et al.',
			title: 'Interpreting Physics in Video World Models',
			url: 'https://arxiv.org/abs/2602.07050',
			contribution:
				'Used layerwise probes, subspace geometry, patch decoding, and attention ablations to study physical variables in large video encoders.',
			impact:
				'Found that motion direction becomes accessible at a sharp middle-depth transition and has a distributed, circular geometry.',
			exercise:
				'Probe a video encoder for speed and direction at each layer, encoding direction by its sine and cosine.',
			caveat:
				'The study concerns encoder-based video models. Video diffusion models may organize physical information differently.',
			sourceType: 'Research preprint'
		},
		{
			id: 'motion-maps',
			year: 2026,
			label: 'Motion maps in video diffusion',
			theme: 'Video models',
			authors: 'Youngjun Jun, Seil Kang, Woojung Han & Seong Jae Hwang',
			title:
				'Interpretable Motion-Attentive Maps: Spatio-Temporally Localizing Concepts in Video Diffusion Transformers',
			url: 'https://arxiv.org/abs/2603.02919',
			contribution:
				'Built per-frame saliency maps for text concepts and selected motion features that show when and where a motion occurs.',
			impact:
				'Extended concept localization in diffusion transformers from objects to motion words, without gradients or parameter updates.',
			exercise:
				'Generate a clip with one moving and one still object, then check whether the motion word’s map follows only the moving one.',
			caveat:
				'Localization shows where a motion concept is expressed, not how the model computes the trajectory.',
			sourceType: 'Research preprint'
		},
		{
			id: 'diffract',
			year: 2026,
			label: 'Circuit tracing in diffusion transformers',
			theme: 'Image diffusion',
			authors: 'Artyom Mazur, Nina Konovalova & Aibek Alanov',
			title: 'DifFRACT: Diffusion Feature Reconstruction and Attribution for Circuit Tracing',
			url: 'https://arxiv.org/abs/2606.15796',
			contribution:
				'Trained timestep-conditioned transcoders for FLUX.1 [schnell] and built attribution graphs over text and image features.',
			impact:
				'Brought transcoder-based circuit tracing to multimodal diffusion transformers and tested explanations of generation errors by intervention.',
			exercise:
				'Choose features for a color error by graph attribution and by co-activation, then compare interventions at an equal feature budget.',
			caveat:
				'June 2026 preprint, revised October. The replacement approximates the MLPs and linearizes the remaining computation.',
			sourceType: 'Research preprint'
		},
		{
			id: 'look-dont-touch',
			year: 2026,
			label: 'Detection versus intervention',
			theme: 'Image diffusion',
			authors: 'Enrico Cassano, Riccardo Renzulli, Rayyan Ahmed, Marco Grangetto & Stephan Alaniz',
			title: 'Look But Don’t Touch with Sparse Autoencoders for Unlearning in Diffusion Models',
			url: 'https://arxiv.org/abs/2606.31699',
			contribution:
				'Evaluated sparse autoencoder features for object erasure and found that direct latent edits often create out-of-distribution activations and artifacts.',
			impact:
				'Separated two claims that are often joined: a feature can detect a concept well without being a good control.',
			exercise:
				'Measure activation norms before and after a feature edit, then compare with replacing the same patches by natural ones.',
			caveat:
				'The evidence concerns erasure and steering in the tested diffusion models and autoencoders.',
			sourceType: 'Research preprint'
		},
		{
			id: 'video-physics-attention',
			year: 2026,
			label: 'Attention and physics failures in video',
			theme: 'Video models',
			authors: 'Yueyan Li, Haibo Wang, Caixia Yuan & Xiaojie Wang',
			title:
				'Why Do Video Diffusion Models Violate Physics? Unveiling the Flaws in Attention Mechanisms',
			url: 'https://arxiv.org/abs/2609.23658',
			contribution:
				'Studied how motion trajectories form early in denoising, identified heads that drive motion planning, and linked failures to spatial attention decay from rotary position embeddings.',
			impact:
				'Moved from measuring physics errors towards an internal explanation, with a frequency-scaling change as a test.',
			exercise:
				'Plot attention against spatial distance for several rotary frequency scales in a toy attention layer.',
			caveat:
				'September 2026 preprint. Improved physical plausibility after a change supports the explanation but does not exclude other causes.',
			sourceType: 'Research preprint'
		}
	]
};
