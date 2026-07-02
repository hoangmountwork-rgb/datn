import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { FloatButton } from 'antd';
export default function LayoutApp() {
	return (
		<>
			<Header />
			<div className=''>
				<Outlet />
			</div>
			<Footer />
			<FloatButton.BackTop tooltip='Back to top' />
		</>
	);
}
