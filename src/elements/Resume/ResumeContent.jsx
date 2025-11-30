import React from "react";
import styled from "styled-components";
import BodyContent from "@elements/Window/BodyContent";

const Iframe = styled.iframe`
	width: 100%;
	border: none;
`;

const ResumeContent = () => {
	const driveFileId = "1__h09MhQqlk98iZdqb-h72H5rVJNKJOC";

	return (
		<BodyContent>
			<Iframe
				src={`https://drive.google.com/file/d/${driveFileId}/preview`}
				frameBorder="0"
				title="Khaled Azam's Resume"
			></Iframe>
		</BodyContent>
	);
};
export default ResumeContent;
