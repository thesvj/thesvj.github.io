import type { Timeline } from './timelines';

// Entries are dated by first public release, so preprints precede their conference versions.
export const interpretabilityTimeline: Timeline = {
	slug: 'interpretability',
	title: 'Interpretability',
	description:
		'Works on understanding what neural networks represent and compute, from vision and language models to image and video generation.',
	reviewedAt: '2026-12-22',
	dateLabel: 'Updated',
	findingsFrom: 2026,
	scope:
		'Selected research from 2013–2026: explanation goals, interpretable models, visual explanations, probing, causal methods, circuits, sparse features, training dynamics, language and vision models, image diffusion, and video models. Years refer to the first public version.',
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
				'Each picture is rebuilt from a single activation, so it misses what units do together. The patterns come from real validation images and are not samples from the model.'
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
			id: 'rnn-cells',
			year: 2015,
			label: 'Interpretable cells in recurrent networks',
			theme: 'Language model internals',
			authors: 'Andrej Karpathy, Justin Johnson & Li Fei-Fei',
			title: 'Visualizing and Understanding Recurrent Networks',
			url: 'https://arxiv.org/abs/1506.02078',
			contribution:
				'Analyzed character-level LSTMs and found individual cells that track line length, quotes, and brackets.',
			impact:
				'Gave early evidence that a language model can keep readable state over long distances.',
			exercise:
				'Train a small character model on bracketed text and look for a unit whose value follows nesting depth.',
			caveat:
				'Only some cells are easy to read. Later work shows that many concepts are spread over several units.'
		},
		{
			id: 'lrp',
			year: 2015,
			label: 'Layer-wise relevance propagation',
			theme: 'Probing & attribution',
			authors: 'Sebastian Bach et al.',
			title:
				'On Pixel-Wise Explanations for Non-Linear Classifier Decisions by Layer-Wise Relevance Propagation',
			url: 'https://doi.org/10.1371/journal.pone.0130140',
			contribution:
				'Decomposed a classifier output backwards through its layers into relevance scores for individual input pixels.',
			impact: 'Established conservation-based attribution, later extended to transformers.',
			exercise:
				'Apply a basic propagation rule to a two-layer ReLU network and check that relevance is conserved at each layer.',
			caveat:
				'The basic rule can give unbounded relevance when activations are near zero. The stabilized version fixes this but absorbs some relevance, so conservation is only approximate.'
		},
		{
			id: 'lime',
			year: 2016,
			label: 'Local surrogate explanations',
			theme: 'Probing & attribution',
			authors: 'Marco Tulio Ribeiro, Sameer Singh & Carlos Guestrin',
			title: '“Why Should I Trust You?”: Explaining the Predictions of Any Classifier',
			url: 'https://arxiv.org/abs/1602.04938',
			contribution:
				'Explained one prediction by fitting a simple interpretable model to the classifier’s outputs near that input.',
			impact: 'Made explanation possible for any classifier without access to its internals.',
			exercise:
				'Explain one prediction with several random seeds and neighborhood widths, then compare the top features.',
			caveat:
				'Explanations can vary with sampling and neighborhood choice, and describe input-output behavior rather than internal computation.'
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
				'Maps have only the resolution of the chosen layer, and the authors show ResNet layers where the method fails to localize the category.'
		},
		{
			id: 'rigorous-science',
			year: 2017,
			label: 'What interpretability should mean',
			theme: 'Explanation goals & design',
			authors: 'Finale Doshi-Velez & Been Kim',
			title: 'Towards a Rigorous Science of Interpretable Machine Learning',
			url: 'https://arxiv.org/abs/1702.08608',
			contribution:
				'Defined interpretability, described when it is needed, and proposed a taxonomy of ways to evaluate it.',
			impact:
				'Asked researchers to test explanations against a stated purpose instead of assuming that they are useful.',
			exercise:
				'Take one explanation method and write down its user, their task, and a measurement that could show it failing.',
			caveat:
				'This is a position paper. It gives a framework for evaluation, not a single accepted definition or metric.'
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
				'The user must choose the baseline, and a black image is a poor one for dark objects. Scores are given per feature, so interactions between features stay hidden.'
		},
		{
			id: 'influence-functions',
			year: 2017,
			label: 'Influence functions',
			theme: 'Training data & dynamics',
			authors: 'Pang Wei Koh & Percy Liang',
			title: 'Understanding Black-box Predictions via Influence Functions',
			url: 'https://arxiv.org/abs/1703.04730',
			contribution:
				'Estimated how a prediction would change if a training example were given more or less weight, using gradients and Hessian-vector products.',
			impact:
				'Extended explanation from input features to the training data that shaped a prediction.',
			exercise:
				'Compute influence for logistic regression, then remove the top examples, retrain, and compare the real change.',
			caveat:
				'The theory assumes a well-behaved optimum. Estimates can be unreliable for deep non-convex networks.'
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
			id: 'shap',
			year: 2017,
			label: 'Shapley additive explanations',
			theme: 'Probing & attribution',
			authors: 'Scott M. Lundberg & Su-In Lee',
			title: 'A Unified Approach to Interpreting Model Predictions',
			url: 'https://arxiv.org/abs/1705.07874',
			contribution:
				'Unified several additive attribution methods and connected them with Shapley values from cooperative game theory.',
			impact:
				'Gave feature attribution a common theoretical basis and became widely used, especially for tabular models.',
			exercise:
				'Compute exact Shapley values for a three-feature function and compare them with a sampled estimate.',
			caveat:
				'Results depend on how missing features are represented. Correlated features make the values harder to interpret.'
		},
		{
			id: 'counterfactual-explanations',
			year: 2017,
			label: 'Counterfactual explanations',
			theme: 'Explanation goals & design',
			authors: 'Sandra Wachter, Brent Mittelstadt & Chris Russell',
			title:
				'Counterfactual Explanations without Opening the Black Box: Automated Decisions and the GDPR',
			url: 'https://arxiv.org/abs/1711.00399',
			contribution:
				'Proposed explaining a decision by the smallest change to the input that would have produced the desired outcome.',
			impact: 'Focused explanation on what an affected person can understand, contest, or change.',
			exercise:
				'Find the nearest input that flips a two-feature classifier, then repeat with one feature that is not allowed to change.',
			caveat:
				'Many counterfactuals can exist, some may be impossible in practice, and they do not describe the internal mechanism.'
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
			id: 'protopnet',
			year: 2018,
			label: 'Prototype networks',
			theme: 'Explanation goals & design',
			authors: 'Chaofan Chen et al.',
			title: 'This Looks Like That: Deep Learning for Interpretable Image Recognition',
			url: 'https://arxiv.org/abs/1806.10574',
			contribution:
				'Built a classifier that compares image parts with learned prototypes and combines that evidence into a prediction.',
			impact:
				'Showed one way to make explanation part of the model’s own computation, with accuracy comparable to a similar standard network.',
			exercise:
				'Train a prototype layer on a small image dataset and show the closest training patch for each prototype.',
			caveat:
				'Similarity in feature space may not match what a person sees as similar, so prototype images can still mislead.'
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
				'The tests can rule out unsuitable methods, but they give no score for how good the remaining ones are.'
		},
		{
			id: 'gan-dissection',
			year: 2018,
			label: 'GAN Dissection',
			theme: 'Visual explanations',
			authors: 'David Bau et al.',
			title: 'GAN Dissection: Visualizing and Understanding Generative Adversarial Networks',
			url: 'https://arxiv.org/abs/1811.10597',
			contribution:
				'Found units in image generators that match object concepts, then switched them on and off to measure their causal effect.',
			impact:
				'Brought unit-level interventions to generative vision models before similar studies of diffusion.',
			exercise:
				'Ablate the units matched to one object class in a small GAN and measure how often that object disappears.',
			caveat:
				'Concept matching depends on a segmentation model, and the results concern convolutional GANs.'
		},
		{
			id: 'interpretable-by-design',
			year: 2018,
			label: 'Interpretable models by design',
			theme: 'Explanation goals & design',
			authors: 'Cynthia Rudin',
			title:
				'Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead',
			url: 'https://arxiv.org/abs/1811.10154',
			contribution:
				'Argued that high-stakes decisions should use inherently interpretable models instead of later explanations of black boxes.',
			impact:
				'Made the difference between explaining a model and using an understandable model a central question in the field.',
			exercise:
				'Compare a small rule list with a boosted-tree model on tabular data, reporting both accuracy and rule length.',
			caveat:
				'This is an argument supported by examples. For raw images, audio, and text, equally accurate interpretable models can be hard to build.'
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
			id: 'cka',
			year: 2019,
			label: 'Centered kernel alignment',
			theme: 'Representation comparison',
			authors: 'Simon Kornblith, Mohammad Norouzi, Honglak Lee & Geoffrey Hinton',
			title: 'Similarity of Neural Network Representations Revisited',
			url: 'https://arxiv.org/abs/1905.00414',
			contribution:
				'Compared representations through similarities between examples and introduced centered kernel alignment as an index.',
			impact:
				'Gave a practical way to compare layers and separately trained networks, even when their neurons do not correspond.',
			exercise:
				'Compute linear CKA between all layers of two small networks trained from different seeds and draw the heatmap.',
			caveat:
				'Scores depend on the chosen examples and can be dominated by a few large principal components.'
		},
		{
			id: 'structural-probe',
			year: 2019,
			label: 'Structural probe for syntax',
			theme: 'Probing & attribution',
			authors: 'John Hewitt & Christopher D. Manning',
			title: 'A Structural Probe for Finding Syntax in Word Representations',
			url: 'https://aclanthology.org/N19-1419/',
			contribution:
				'Tested whether a linear transformation of word representations gives distances that match distances in a syntax tree.',
			impact:
				'Moved probing from separate labels to whole structures and found evidence of syntax trees in ELMo and BERT.',
			exercise:
				'Build a parse tree for one sentence, compute word distances, and compare them with distances learned from hidden states.',
			caveat:
				'The distance probe recovers undirected trees, so edge direction needs a separate depth probe. Both are trained on annotated parse trees.'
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
			id: 'causal-mediation',
			year: 2020,
			label: 'Causal mediation analysis',
			theme: 'Causal methods',
			authors: 'Jesse Vig et al.',
			title: 'Causal Mediation Analysis for Interpreting Neural NLP: The Case of Gender Bias',
			url: 'https://arxiv.org/abs/2004.12265',
			contribution:
				'Treated neurons and attention heads as mediators and measured how much of an input change passes through each one.',
			impact:
				'Brought causal mediation to transformer language models, an approach used in later tracing and patching studies.',
			exercise:
				'Estimate direct and indirect effects for one attention head using pairs of prompts that differ in a single word.',
			caveat:
				'The case study covers binary gender bias in pretrained models, and effects of separate components need not add up.'
		},
		{
			id: 'concept-bottleneck',
			year: 2020,
			label: 'Concept bottleneck models',
			theme: 'Explanation goals & design',
			authors: 'Pang Wei Koh et al.',
			title: 'Concept Bottleneck Models',
			url: 'https://arxiv.org/abs/2007.04612',
			contribution:
				'Predicted human-labelled concepts first, then used only those concepts to predict the final label.',
			impact:
				'Allowed a person to correct a concept at test time and see how the final prediction changes.',
			exercise:
				'Train a bottleneck on synthetic shapes with color and size concepts, then correct one wrong concept at test time.',
			caveat:
				'The method needs concept labels during training, and learned concept scores can carry extra information that people do not notice.'
		},
		{
			id: 'logit-lens',
			year: 2020,
			label: 'Logit lens',
			theme: 'Probing & attribution',
			authors: 'nostalgebraist',
			title: 'Interpreting GPT: the Logit Lens',
			url: 'https://www.lesswrong.com/posts/AcKRB8wDpdaN6v6ru/interpreting-gpt-the-logit-lens',
			contribution:
				'Applied GPT-2’s final decoder to intermediate layers to see how the predicted token changes with depth.',
			impact:
				'Gave a very simple view of layer-by-layer prediction and led to trained versions such as the tuned lens.',
			exercise:
				'Decode every layer of GPT-2 on one sentence and mark where the final prediction first appears.',
			caveat:
				'It is less reliable in early layers and in some model families, where intermediate states do not line up with the final decoder.',
			sourceType: 'Blog post'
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
			id: 'multimodal-neurons',
			year: 2021,
			label: 'Multimodal neurons in CLIP',
			theme: 'Vision & multimodal models',
			authors: 'Gabriel Goh et al.',
			title: 'Multimodal Neurons in Artificial Neural Networks',
			url: 'https://distill.pub/2021/multimodal-neurons/',
			contribution:
				'Found CLIP neurons that respond to one concept across photographs, drawings, and written words.',
			impact:
				'Showed how abstract some units in vision-language models are, and related this to failures caused by text in images.',
			exercise:
				'Collect photos, sketches, and rendered text for one concept and compare a chosen neuron’s responses.',
			caveat:
				'Neurons can respond to several concepts, and naming one from its strongest examples can miss its other uses.'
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
				'Maps were checked with noun segmentation and human ratings on Stable Diffusion. Verbs and adjectives have no ground-truth mask to compare against.'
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
				'Othello has fixed rules and a fully known state. The authors leave more complex games for future work.'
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
			id: 'ccs',
			year: 2022,
			label: 'Latent knowledge without labels',
			theme: 'Language model internals',
			authors: 'Collin Burns, Haotian Ye, Dan Klein & Jacob Steinhardt',
			title: 'Discovering Latent Knowledge in Language Models Without Supervision',
			url: 'https://arxiv.org/abs/2212.03827',
			contribution:
				'Found an activation direction that gives consistent answers to a statement and its negation, without using truth labels.',
			impact: 'Opened a line of work on separating what a model represents from what it says.',
			exercise:
				'Fit the consistency objective on paired yes and no statements, then compare it with a supervised linear probe.',
			caveat:
				'Properties other than truth can also satisfy logical consistency, so the direction found needs independent tests.'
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
			id: 'das',
			year: 2023,
			label: 'Distributed alignment search',
			theme: 'Causal methods',
			authors: 'Atticus Geiger, Zhengxuan Wu, Christopher Potts, Thomas Icard & Noah D. Goodman',
			title:
				'Finding Alignments Between Interpretable Causal Variables and Distributed Neural Representations',
			url: 'https://arxiv.org/abs/2303.02536',
			contribution:
				'Used gradient descent to find directions, rather than single neurons, that play the role of a variable in a causal model.',
			impact: 'Made causal abstraction practical when a concept is spread across many neurons.',
			exercise:
				'Learn a rotation that isolates an equality variable in a small network, then test it by interchange on held-out inputs.',
			caveat:
				'A flexible search can find alignments that do not reflect normal computation, so held-out and control tests matter.'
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
			id: 'unfaithful-cot',
			year: 2023,
			label: 'Unfaithful chain-of-thought',
			theme: 'Language model internals',
			authors: 'Miles Turpin, Julian Michael, Ethan Perez & Samuel R. Bowman',
			title:
				'Language Models Don’t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting',
			url: 'https://arxiv.org/abs/2305.04388',
			contribution:
				'Added biasing features to prompts and found that models often followed the bias without mentioning it in their reasoning.',
			impact:
				'Showed that readable reasoning can be a misleading account of why a model gave an answer.',
			exercise:
				'Reorder options so the correct answer is always A in the examples, then check whether the reasoning mentions the pattern.',
			caveat:
				'The tests used GPT-3.5 and Claude 1.0 with selected biases. Rates of unfaithfulness differ across models and tasks.'
		},
		{
			id: 'neuron-explanations',
			year: 2023,
			label: 'Automated neuron explanations',
			theme: 'Language model internals',
			authors: 'Steven Bills et al.',
			title: 'Language Models Can Explain Neurons in Language Models',
			url: 'https://openaipublic.blob.core.windows.net/neuron-explainer/paper/index.html',
			contribution:
				'Used GPT-4 to write an explanation of a neuron, simulate its activations from that explanation, and score the match.',
			impact:
				'Introduced an explain, simulate, and score procedure that made it possible to label units at large scale.',
			exercise:
				'Write an explanation for one neuron, predict its activation on unseen text, and compute the correlation.',
			caveat:
				'Most explanations scored poorly. The method looks for short descriptions, which many neurons may not have.',
			sourceType: 'Technical report'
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
				'The authors show matching failures when a key point is ambiguous or when viewpoint and appearance change too much.'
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
			id: 'cot-faithfulness',
			year: 2023,
			label: 'Measuring chain-of-thought faithfulness',
			theme: 'Language model internals',
			authors: 'Tamera Lanham et al.',
			title: 'Measuring Faithfulness in Chain-of-Thought Reasoning',
			url: 'https://arxiv.org/abs/2307.13702',
			contribution:
				'Changed written reasoning by adding mistakes or paraphrasing it, then measured whether the final answer changed.',
			impact:
				'Turned faithfulness into an intervention test and found that dependence on written reasoning varies widely between tasks.',
			exercise:
				'Insert one arithmetic mistake into a reasoning chain and record how often the final answer follows the mistake.',
			caveat:
				'The authors note that they cannot observe the model’s real reasoning, so the tests can expose unfaithful cases but cannot confirm faithful ones.'
		},
		{
			id: 'hydra-effect',
			year: 2023,
			label: 'Self-repair after ablation',
			theme: 'Causal methods',
			authors: 'Thomas McGrath, Matthew Rahtz, Janos Kramar, Vladimir Mikulik & Shane Legg',
			title: 'The Hydra Effect: Emergent Self-repair in Language Model Computations',
			url: 'https://arxiv.org/abs/2307.15771',
			contribution:
				'Found that when one attention layer is ablated, a later layer can compensate for it.',
			impact: 'Showed that a small ablation effect does not prove a component is unimportant.',
			exercise:
				'Ablate one head and compare its direct effect on the logits with the total change after later layers respond.',
			caveat:
				'The effect was studied mainly in factual recall and its strength varies across layers and prompts.'
		},
		{
			id: 'othello-linear',
			year: 2023,
			label: 'Linear world state in Othello models',
			theme: 'Language model internals',
			authors: 'Neel Nanda, Andrew Lee & Martin Wattenberg',
			title: 'Emergent Linear Representations in World Models of Self-Supervised Sequence Models',
			url: 'https://arxiv.org/abs/2309.00941',
			contribution:
				'Found that the Othello model’s board state is linear when described as own and opponent pieces instead of black and white.',
			impact:
				'Showed that the choice of variables can decide whether a representation looks simple, and controlled the model with vector arithmetic.',
			exercise:
				'Train linear probes with absolute and player-relative labels on the same activations and compare accuracy.',
			caveat: 'The evidence comes from a synthetic game, where the true state is known exactly.'
		},
		{
			id: 'syntax-acquisition',
			year: 2023,
			label: 'Sudden syntax acquisition',
			theme: 'Training data & dynamics',
			authors: 'Angelica Chen, Ravid Shwartz-Ziv, Kyunghyun Cho, Matthew L. Leavitt & Naomi Saphra',
			title:
				'Sudden Drops in the Loss: Syntax Acquisition, Phase Transitions, and Simplicity Bias in MLMs',
			url: 'https://arxiv.org/abs/2309.07311',
			contribution:
				'Followed syntactic attention heads through pretraining and changed their formation to test their causal role.',
			impact:
				'Showed that studying training can answer questions that a finished model cannot, including which abilities depend on earlier structure.',
			exercise:
				'Save checkpoints of a small masked language model and plot loss beside one measure of syntactic attention.',
			caveat:
				'The case study concerns masked language models and one kind of attention structure. Other abilities may develop differently.'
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
			id: 'linear-representation',
			year: 2023,
			label: 'Linear representation hypothesis',
			theme: 'Language model internals',
			authors: 'Kiho Park, Yo Joong Choe & Victor Veitch',
			title: 'The Linear Representation Hypothesis and the Geometry of Large Language Models',
			url: 'https://arxiv.org/abs/2311.03658',
			contribution:
				'Used counterfactuals to define what it means for a concept to be a direction, and connected the definitions to probing and steering.',
			impact:
				'Clarified an assumption behind probes, steering vectors, and sparse features, and proposed a causal inner product.',
			exercise:
				'Estimate one concept direction from word pairs and compare similarities under Euclidean and whitened inner products.',
			caveat:
				'The theory covers concepts that fit its counterfactual definition. Other work finds circular and multidimensional features.'
		},
		{
			id: 'patchscopes',
			year: 2024,
			label: 'Patchscopes',
			theme: 'Probing & attribution',
			authors: 'Asma Ghandeharioun, Avi Caciularu, Adam Pearce, Lucas Dixon & Mor Geva',
			title:
				'Patchscopes: A Unifying Framework for Inspecting Hidden Representations of Language Models',
			url: 'https://arxiv.org/abs/2401.06102',
			contribution:
				'Moved a hidden state into a separate prompt so that a language model can describe it in words.',
			impact:
				'Placed vocabulary projections and several interventions in one framework, and allowed one model to inspect another.',
			exercise:
				'Patch the final token of a named entity into a description prompt and compare the answers from each source layer.',
			caveat:
				'The explaining model can add its own knowledge, so a fluent description needs a separate check.'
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
			id: 'loss-degeneracy',
			year: 2024,
			label: 'Stagewise development in transformers',
			theme: 'Training data & dynamics',
			authors:
				'Jesse Hoogland, George Wang, Matthew Farrugia-Roberts, Liam Carroll, Susan Wei & Daniel Murfet',
			title: 'Loss Landscape Degeneracy and Stagewise Development in Transformers',
			url: 'https://arxiv.org/abs/2402.02364',
			contribution:
				'Tracked the local learning coefficient during training and divided training into stages where loss-landscape geometry changes.',
			impact:
				'Linked ideas from singular learning theory to the formation of structure and behavior in transformers.',
			exercise:
				'Compare the loss surfaces of x² and x⁴ near zero, then explain why the flatter one has more low-loss parameters.',
			caveat:
				'The authors call the evidence suggestive. The coefficient must be estimated, and the experiments use small transformers.'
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
			id: 'platonic-representation',
			year: 2024,
			label: 'Platonic representation hypothesis',
			theme: 'Representation comparison',
			authors: 'Minyoung Huh, Brian Cheung, Tongzhou Wang & Phillip Isola',
			title: 'The Platonic Representation Hypothesis',
			url: 'https://arxiv.org/abs/2405.07987',
			contribution:
				'Argued that representations in different networks and modalities are becoming more alike as models grow.',
			impact:
				'Raised the question of whether vision and language models approach a shared statistical model of the world.',
			exercise:
				'Embed matched images and captions with separate models and compare nearest-neighbor overlap with shuffled pairs.',
			caveat:
				'The authors discuss counterexamples, such as information that exists in only one modality. Measured alignment between vision and language models was still low, at about 0.16 out of 1.'
		},
		{
			id: 'scaling-monosemanticity',
			year: 2024,
			label: 'Sparse features in a production model',
			theme: 'Sparse features',
			authors: 'Adly Templeton et al.',
			title: 'Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet',
			url: 'https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html',
			contribution:
				'Scaled sparse autoencoders to Claude 3 Sonnet and extracted many interpretable features.',
			impact:
				'Showed that dictionary learning can work well beyond toy models and found features that appear relevant to safety.',
			exercise:
				'Choose a feature in an open autoencoder and test its description on examples written to break it.',
			caveat:
				'Training used text without chat-formatted data, and the authors point out that there is no ground-truth objective for judging features.'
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
				'The authors call this an existence proof. Their extraction method relies on heuristics, and the result may not carry over to larger or proprietary models.'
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
			id: 'gemma-scope',
			year: 2024,
			label: 'Gemma Scope',
			theme: 'Sparse features',
			authors: 'Tom Lieberum et al.',
			title: 'Gemma Scope: Open Sparse Autoencoders Everywhere All At Once on Gemma 2',
			url: 'https://arxiv.org/abs/2408.05147',
			contribution:
				'Released sparse autoencoders for every layer and sublayer of Gemma 2 2B and 9B, with selected layers of the 27B model.',
			impact:
				'Let researchers without large training budgets study sparse features across a whole model.',
			exercise:
				'Load autoencoders for three layers and follow how the active features for one sentence change with depth.',
			caveat:
				'Findings can depend on these particular models and dictionaries, and reconstruction is not exact.'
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
			id: 'crosscoders',
			year: 2024,
			label: 'Sparse crosscoders',
			theme: 'Sparse features',
			authors:
				'Jack Lindsey, Adly Templeton, Jonathan Marcus, Thomas Conerly, Joshua Batson & Christopher Olah',
			title: 'Sparse Crosscoders for Cross-Layer Features and Model Diffing',
			url: 'https://transformer-circuits.pub/2024/crosscoders/index.html',
			contribution:
				'Trained one sparse dictionary that reads from and writes to several layers, and extended the idea to comparing models.',
			impact:
				'Gave a way to follow a feature through layers and to study what differs between two related models.',
			exercise:
				'Train a crosscoder on two layers of a toy transformer and count shared and layer-specific features.',
			caveat:
				'A preliminary note by the authors’ own description. Later work found that sparsity penalties can make shared features look model-specific.',
			sourceType: 'Research note'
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
				'Results concern particular models, autoencoders, and tasks. They do not test every use of sparse features. A May 2026 preprint reports much better steering with supervised feature selection.'
		},
		{
			id: 'saeuron',
			year: 2025,
			label: 'Concept unlearning with sparse features',
			theme: 'Image diffusion',
			authors: 'Bartosz Cywiński & Kamil Deja',
			title:
				'SAeUron: Interpretable Concept Unlearning in Diffusion Models with Sparse Autoencoders',
			url: 'https://arxiv.org/abs/2501.18052',
			contribution:
				'Trained sparse autoencoders on activations from several denoising steps and blocked selected features to remove concepts.',
			impact:
				'Connected feature discovery with a practical editing task and reported strong unlearning results.',
			exercise:
				'Suppress features for one style and measure both its removal and the damage to unrelated prompts.',
			caveat:
				'Suppression at inference does not erase knowledge from the weights. Later work reports artifacts from direct edits of sparse features.'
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
				'Results are close to chance for interactions such as collisions and solidity. The authors point to training data and frame rate as likely reasons.'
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
				'The authors report satisfying insight for only about a quarter of the prompts they tried, and call the chosen cases a biased sample.'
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
			id: 'difftrack',
			year: 2025,
			label: 'Temporal correspondence in video diffusion',
			theme: 'Video models',
			authors: 'Jisu Nam et al.',
			title: 'Emergent Temporal Correspondences from Video Diffusion Transformers',
			url: 'https://arxiv.org/abs/2506.17220',
			contribution:
				'Measured how layers, representations, and timesteps in video diffusion transformers match points across frames.',
			impact:
				'Found that query-key similarity in specific layers carries temporal matching, and used it for zero-shot point tracking.',
			exercise:
				'Track one point through a generated clip using query-key similarity from several layers and compare the errors.',
			caveat:
				'Matching points across visible frames is different from keeping the state of an object that is hidden.'
		},
		{
			id: 'spd',
			year: 2025,
			label: 'Stochastic parameter decomposition',
			theme: 'Sparse features',
			authors: 'Lucius Bushnaq, Dan Braun & Lee Sharkey',
			title: 'Stochastic Parameter Decomposition',
			url: 'https://arxiv.org/abs/2506.20790',
			contribution:
				'Decomposed network weights into sparsely used components with a method more scalable and stable than earlier attribution-based decomposition.',
			impact:
				'Offered an alternative to activation dictionaries by treating mechanisms as parts of the parameters.',
			exercise:
				'Decompose a toy model of superposition and compare the recovered components with its known mechanisms.',
			caveat: 'The experiments remain small compared with modern language models.'
		},
		{
			id: 'persona-vectors',
			year: 2025,
			label: 'Persona vectors',
			theme: 'Language model internals',
			authors: 'Runjin Chen, Andy Arditi, Henry Sleight, Owain Evans & Jack Lindsey',
			title: 'Persona Vectors: Monitoring and Controlling Character Traits in Language Models',
			url: 'https://arxiv.org/abs/2507.21509',
			contribution:
				'Extracted activation directions for character traits from natural-language descriptions, then used them for monitoring and steering.',
			impact:
				'Linked internal directions to personality changes during fine-tuning and to the training data that causes them.',
			exercise:
				'Extract a direction for a formal writing style and test whether it predicts the style of new responses.',
			caveat:
				'Traits are defined and scored through prompts and model judges, and related traits can share directions.'
		},
		{
			id: 'counting-manifolds',
			year: 2025,
			label: 'Feature manifolds for counting',
			theme: 'Language model internals',
			authors: 'Wes Gurnee et al.',
			title: 'When Models Manipulate Manifolds: The Geometry of a Counting Task',
			url: 'https://transformer-circuits.pub/2025/linebreaks/index.html',
			contribution:
				'Studied how Claude 3.5 Haiku tracks position in a line and decides when to break fixed-width text.',
			impact:
				'Showed that one mechanism can be read both as discrete features and as movement along a curved manifold.',
			exercise:
				'Average hidden states by character position in a line and plot them on their first three principal components.',
			caveat:
				'This is a detailed study of one perceptual task in one model. Other quantities may have a different geometry.'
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
				'The maps localize motion in both space and time, and also work for zero-shot video segmentation, without gradients or parameter updates.',
			exercise:
				'Generate a clip with one moving and one still object, then check whether the motion word’s map follows only the moving one.',
			caveat:
				'Localization shows where a motion concept is expressed, not how the model computes the trajectory.',
			sourceType: 'Research preprint'
		},
		{
			id: 'natural-language-autoencoders',
			year: 2026,
			label: 'Natural language autoencoders',
			theme: 'Probing & attribution',
			authors: 'Kit Fraser-Taliente et al.',
			title: 'Natural Language Autoencoders Produce Unsupervised Explanations of LLM Activations',
			url: 'https://transformer-circuits.pub/2026/nla/',
			contribution:
				'Jointly trained one model to describe an activation in words and another to reconstruct the activation from that description.',
			impact:
				'Explanations became more informative during training. In an audit of Claude Opus 4.6, they showed cases where the model believed it was being tested but did not say so.',
			exercise:
				'Write a short description of a toy activation, give it to a separate decoder, and measure how much is recovered.',
			caveat:
				'Explanations can contain false claims about the input, and the method cannot tell which part of an activation produced a given statement.'
		},
		{
			id: 'invisible-physics',
			year: 2026,
			label: 'Hidden physical knowledge in video diffusion',
			theme: 'Video models',
			authors: 'Parsa Esmati et al.',
			title: 'The Invisible Hand of Physics: When Video Diffusion Models Know More Than They Show',
			url: 'https://arxiv.org/abs/2606.05328',
			contribution:
				'Inverted sampling for real videos and probed the recovered diffusion states for physical plausibility.',
			impact:
				'Found plausibility linearly decodable inside the denoising transformer but absent from its VAE input.',
			exercise:
				'Probe a toy video generator for valid and invalid motion, with its input latents as a baseline.',
			caveat:
				'Results depend on how accurately sampling is inverted: a better solver raised probe accuracy. The linear probes do not test causal use.',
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
				'The graphs recover a shift from prompt-driven to image-driven computation during denoising. Features chosen from a graph fixed a color error more often than the target feature alone.',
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
				'Using the features only to find an object, then replacing those patches, erased it more cleanly than editing the features directly.',
			exercise:
				'Measure activation norms before and after a feature edit, then compare with replacing the same patches by natural ones.',
			caveat:
				'The evidence concerns erasure and steering in the tested diffusion models and autoencoders.',
			sourceType: 'Research preprint'
		},
		{
			id: 'global-workspace',
			year: 2026,
			label: 'Verbalizable representations',
			theme: 'Language model internals',
			authors: 'Wes Gurnee et al.',
			title: 'Verbalizable Representations Form a Global Workspace in Language Models',
			url: 'https://transformer-circuits.pub/2026/workspace/index.html',
			contribution:
				'Identified a small set of internal representations that Claude can report, control, and use for flexible reasoning.',
			impact:
				'Claude can report and deliberately use a small part of its internal representations, while a much larger amount of processing runs automatically.',
			exercise:
				'List the intermediate concepts needed for a two-step question and design an intervention that tests one of them.',
			caveat:
				'The workspace is a functional comparison. The authors take no position on subjective experience.'
		},
		{
			id: 'motion-heads',
			year: 2026,
			label: 'Motion heads in diffusion transformers',
			theme: 'Video models',
			authors: 'Sunyoung Jung et al.',
			title: 'Controlling Motion Transfer in Diffusion Transformers via Attention Heads',
			url: 'https://arxiv.org/abs/2607.11081',
			contribution:
				'Identified separate attention heads specialized for motion and for spatial structure in video diffusion transformers.',
			impact:
				'Choosing heads by their role allowed motion to be transferred between videos without changing any parameters.',
			exercise:
				'Score heads on clips with the same motion but different objects, then ablate the best head and a random one.',
			caveat:
				'The authors report that fine, non-rigid motion such as mouth shapes remains difficult, because motion is measured between patches.',
			sourceType: 'Research preprint'
		},
		{
			id: 'bidirectional-induction',
			year: 2026,
			label: 'Induction in masked diffusion language models',
			theme: 'Features & circuits',
			authors: 'Andy Catruna & Emilian Radoi',
			title:
				'Induction in Both Directions: A Mechanistic Analysis of In-Context Learning in Masked Diffusion Language Models',
			url: 'https://arxiv.org/abs/2607.15893',
			contribution:
				'Compared matched attention-only models and found a bidirectional induction circuit in masked diffusion language models.',
			impact:
				'With only left context, the diffusion model was no better at induction than its autoregressive counterpart. With both sides visible, it was stronger.',
			exercise:
				'Mask one token in a repeated sequence and compare induction with left context only and with both sides visible.',
			caveat:
				'The main comparison uses attention-only models, so larger diffusion language models need separate study.',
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
				'Attention falls off too quickly with distance, so objects settle early in implausible positions. Rescaling the position embedding during denoising improved physical plausibility.',
			exercise:
				'Plot attention against spatial distance for several rotary frequency scales in a toy attention layer.',
			caveat:
				'September 2026 preprint. Improved physical plausibility after a change supports the explanation but does not exclude other causes.',
			sourceType: 'Research preprint'
		},
		{
			id: 'rollout-faith',
			year: 2026,
			label: 'Interventions that last through a rollout',
			theme: 'Video models',
			authors: 'Junchi Yao, Ziyi Wang, Youling Huang & Lijie Hu',
			title: 'RolloutFaith: Auditing Persistent Internal Interventions in Visual World Model',
			url: 'https://arxiv.org/abs/2609.36843',
			contribution:
				'Measured whether an internal correction in a world model still improves later predictions after the editing stops.',
			impact:
				'Copying in activations from the real observation improved later predictions in all nine model-task pairs, but the gain shrank with time in five of them.',
			exercise:
				'Edit the hidden position in a toy recurrent world model once and plot the effect over the next twenty steps.',
			caveat:
				'Tests use Crafter, Cartpole, and CoinRun. Large video generators may carry state between steps differently.',
			sourceType: 'Research preprint'
		},
		{
			id: 'motion-unlearning',
			year: 2026,
			label: 'Motion concepts and unlearning',
			theme: 'Video models',
			authors: 'Ping Liu & Chi Zhang',
			title: 'Motion Concept Unlearning in Video Diffusion Models',
			url: 'https://arxiv.org/abs/2609.36832',
			contribution:
				'Used causal interventions to study where video diffusion transformers carry motion concepts, then built a method to remove them during sampling.',
			impact:
				'Found concept-specific motion information in text-conditioning attention, while disturbing temporal position encoding harms all motion.',
			exercise:
				'Suppress one motion word and measure the target motion, other motions, and object appearance separately.',
			caveat:
				'The method corrects outputs during sampling and does not remove the concept from the model weights.',
			sourceType: 'Research preprint'
		},
		{
			id: 'd-scope',
			year: 2026,
			label: 'Sparse features in diffusion transformers',
			theme: 'Image diffusion',
			authors: 'Xinyue Xu, Jiahao Zhang, Lijie Hu, Peter Hase & Hao Wang',
			title: 'D-Scope: Decomposing and Steering Diffusion Transformers with Sparse Autoencoders',
			url: 'https://arxiv.org/abs/2609.39625',
			contribution:
				'Characterized 150 sparse autoencoders across two diffusion transformer families and linked features to visual evidence and masked interventions.',
			impact:
				'High reconstruction quality can coexist with poor use of the dictionary and limited visual evidence for its features.',
			exercise:
				'Choose a feature from its top image patches, then steer it at five strengths in one region with a fixed seed.',
			caveat:
				'Reported gains use the best strength for each case, and preservation outside the edited region does not improve consistently.',
			sourceType: 'Research preprint'
		},
		{
			id: 'diffusion-oracle',
			year: 2026,
			label: 'Diffusion activations in natural language',
			theme: 'Image diffusion',
			authors: 'Yukinori Yamamoto, Kotaro Yoshida & Ryotaro Shimizu',
			title: 'Interpreting Diffusion Model Activations in Natural Language',
			url: 'https://arxiv.org/abs/2611.28621',
			contribution:
				'Trained a model to answer open-ended questions about diffusion activations during generation.',
			impact:
				'The trained reader described the final image from early denoising activations, and helped locate the components behind chosen visual attributes.',
			exercise:
				'Ask about object, color, and layout at several denoising steps and score the answers against the final image.',
			caveat:
				'Answers can reflect what the trained reader has learned, so they need checks against interventions or simpler probes.',
			sourceType: 'Research preprint'
		}
	]
};
