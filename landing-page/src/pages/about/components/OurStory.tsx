import { Flex, Image } from 'antd';

const content = [
	'Founded in 2025, TheMountStore is a trusted online destination specializing in smartphones and mobile accessories. Committed to delivering genuine products, competitive prices, and exceptional customer service, theMountStore partners with leading smartphone brands to provide the latest technology for every customer. ',
	'With an extensive selection of smartphones, tablets, smartwatches, and mobile accessories, theMountStore continuously expands its product catalog to meet the growing demands of modern consumers. Whether you are looking for flagship devices, budget-friendly smartphones, or premium accessories, theMountStore offers a reliable shopping experience with fast delivery and dedicated after-sales support. ',
];

export default function OurStory() {
	return (
		<div className='-mr-app'>
			<Flex gap={16} justify='space-between' align='center'>
				<div className='animate-to-right flex flex-col gap-10 flex-1/3'>
					<h1 className='text-5xl font-semibold'>Our story TheMountStore</h1>
					<div className='flex flex-col gap-6'>
						{content.map(item => (
							<p key={item} className='text-base'>
								{item}
							</p>
						))}
					</div>
				</div>
				<div className="flex-3/5 animate-to-left">
					<Image
						src='/static/images/about-side-image.jpg'
						className=' size-full object-cover'
					/>
				</div>
			</Flex>
		</div>
	);
}
