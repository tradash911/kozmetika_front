import styled from "styled-components";

const StyledBrandSection = styled.div`
  background-image: ${(props) => `url(${props.$bg})`};
  /*  background-image: url("/images/brand_bg_01.png"); */
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;

  height: 500px;
  width: 100%;
  margin: 5rem 0 5rem 0;
`;

function BrandSection({ $bg }) {
  return <StyledBrandSection $bg={$bg}></StyledBrandSection>;
}

export default BrandSection;
