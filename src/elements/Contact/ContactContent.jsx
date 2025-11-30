import React from "react";
//eslint-disable-next-line
import styled from "styled-components";
import theme from "@styles/theme";

const Wrapper = styled.div`
	display: flex;
	flex: 1;
	max-width: 100%;
	height: 100%;
	border-radius: 0 0 0.6rem 0.6rem;
	border: 1px solid ${theme.bodyBorder};
	align-items: center;
	justify-content: center;
`;

const Container = styled.div`
	position: relative;
	width: clamp(20rem, 30rem, 85vw);
`;

const MainSection = styled.ol`
	list-style: none;
	padding: 0.5rem;
	font-size: 1rem;

	background: rgba(32, 33, 39, 0.25);
	box-shadow: inset 0 0 0.1em rgb(255 255 255 / 50%);
	border: solid 1px rgba(40, 40, 40, 0.175);
	border-radius: 0.5rem;
	margin: 1.25rem 1rem;
	a {
		color: #c9cbdb;
		text-decoration: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
	}
	li {
		padding: 0.25rem 0.75rem;
		cursor: pointer;
		display: flex;
		border-radius: 0.25rem;
	}
	li:not(:last-child) {
		margin-bottom: 0.5rem;
	}
	li:hover,
	li:active {
		background: #2a69c2;
		& a {
			color: #fff;
		}
		svg {
			color: rgb(255, 255, 255, 1);
		}
	}
	svg {
		display: inline;
		color: rgb(255, 255, 255, 0.15);
	}
	span {
		vertical-align: baseline;
		font-weight: 600;
	}
`;

const ResumeContent = () => {
	return (
		<Wrapper>
			<Container>
				<MainSection>
					<li>
						<a
							href="https://github.com/khaledazam"
							target="_blank"
							rel="noreferrer"
						>
							<span>GitHub</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M12 .297a12 12 0 0 0-3.792 23.406c.6.111.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.787.418-1.305.762-1.604-2.665-.305-5.466-1.36-5.466-6.053 0-1.337.465-2.431 1.235-3.286-.123-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.237a11.48 11.48 0 0 1 6 0c2.29-1.559 3.297-1.237 3.297-1.237.655 1.652.242 2.873.119 3.176.77.855 1.232 1.949 1.232 3.286 0 4.705-2.804 5.744-5.476 6.042.43.372.823 1.102.823 2.222v3.293c0 .322.216.694.825.576A12 12 0 0 0 12 .297z" />
							</svg>
						</a>
					</li>
					<li>
						<a
							href="https://www.linkedin.com/in/khaled-azam-a37a76303/"
							target="_blank"
							rel="noreferrer"
						>
							<span>LinkedIn</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.047c.476-.9 1.637-1.85 3.37-1.85 3.602 0 4.268 2.37 4.268 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.887 20.452H3.787V9h3.1v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
							</svg>
						</a>
					</li>
					<li>
						<a
							href="https://www.instagram.com/sir.duckld/"
							target="_blank"
							rel="noreferrer"
						>
							<span>Instagram</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M12 2.163c3.2 0 3.584.012 4.85.07 1.17.055 1.97.24 2.427.403a4.92 4.92 0 0 1 1.75 1.145 4.92 4.92 0 0 1 1.145 1.75c.163.457.348 1.257.403 2.427.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.055 1.17-.24 1.97-.403 2.427a4.92 4.92 0 0 1-1.145 1.75 4.92 4.92 0 0 1-1.75 1.145c-.457.163-1.257.348-2.427.403-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.055-1.97-.24-2.427-.403a4.92 4.92 0 0 1-1.75-1.145 4.92 4.92 0 0 1-1.145-1.75c-.163-.457-.348-1.257-.403-2.427C2.175 15.784 2.163 15.4 2.163 12s.012-3.584.07-4.85c.055-1.17.24-1.97.403-2.427a4.92 4.92 0 0 1 1.145-1.75 4.92 4.92 0 0 1 1.75-1.145c.457-.163 1.257-.348 2.427-.403C8.416 2.175 8.8 2.163 12 2.163zm0 1.838c-3.17 0-3.548.012-4.795.07-.995.046-1.534.21-1.89.35-.476.185-.815.407-1.173.765a3.083 3.083 0 0 0-.765 1.173c-.14.356-.304.895-.35 1.89-.058 1.247-.07 1.625-.07 4.795s.012 3.548.07 4.795c.046.995.21 1.534.35 1.89.185.476.407.815.765 1.173.358.358.697.58 1.173.765.356.14.895.304 1.89.35 1.247.058 1.625.07 4.795.07s3.548-.012 4.795-.07c.995-.046 1.534-.21 1.89-.35.476-.185.815-.407 1.173-.765.358-.358.58-.697.765-1.173.14-.356.304-.895.35-1.89.058-1.247.07-1.625.07-4.795s-.012-3.548-.07-4.795c-.046-.995-.21-1.534-.35-1.89a3.083 3.083 0 0 0-.765-1.173 3.083 3.083 0 0 0-1.173-.765c-.356-.14-.895-.304-1.89-.35-1.247-.058-1.625-.07-4.795-.07zm0 3.686a5.314 5.314 0 1 1 0 10.628A5.314 5.314 0 0 1 12 7.687zm0 1.838a3.476 3.476 0 1 0 0 6.952 3.476 3.476 0 0 0 0-6.952zm5.406-3.927a1.24 1.24 0 1 1 0 2.48 1.24 1.24 0 0 1 0-2.48z" />
							</svg>
						</a>
					</li>
					<li>
						<a
							href="https://web.facebook.com/khaled.azam.710171"
							target="_blank"
							rel="noreferrer"
						>
							<span>Facebook</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M22.675 0H1.325A1.32 1.32 0 0 0 0 1.318v21.364C0 23.403.593 24 1.325 24h11.494v-9.294H9.691v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24h-1.918c-1.504 0-1.795.714-1.795 1.763v2.314h3.587l-.467 3.622h-3.12V24h6.116A1.32 1.32 0 0 0 24 22.682V1.318A1.32 1.32 0 0 0 22.675 0z"/>
							</svg>
						</a>
					</li>
					<li>
						<a
							href="https://x.com/khaledazam47774"
							target="_blank"
							rel="noreferrer"
						>
							<span>Twitter</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.249.037.499.062.761.062.361 0 .724-.05 1.061-.137a4.027 4.027 0 0 1-3.23-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.026 4.026 0 0 1 4.028-4.028c1.16 0 2.207.486 2.943 1.272a7.957 7.957 0 0 0 2.556-.973 4.02 4.02 0 0 1-1.771 2.22 8.073 8.073 0 0 0 2.319-.624 8.645 8.645 0 0 1-2.019 2.083z"></path>
							</svg>
						</a>
					</li>
					<li>
						<a
							href="https://t.me/Ava_tar141"
							target="_blank"
							rel="noreferrer"
						>
							<span>Telegram</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"></path>
							</svg>
						</a>
					</li>
					<li>
						<a
							href="https://mail.google.com/mail/?view=cm&fs=1&to=khaled141ma@gmail.com&su=Hi Khaled!&body=I'm coming from your website, are you up for a chat?"
							target="_blank"
							rel="noreferrer"
						>
							<span>Email</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.7-8 5.334L4 8.7V6.297l8 5.333 8-5.333V8.7z"></path>
							</svg>
						</a>
					</li>
				</MainSection>
			</Container>
		</Wrapper>
	);
};

export default ResumeContent;
