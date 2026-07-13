import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  // Front page

  page: {
    flexDirection: "column",
    width: 595,
    height: 842,
  },

  fullPageImage: {
    width: 595,
    height: 841.8,
  },

  // Content page

  contentsPageWrapper: {
    display: "flex",
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#efefef",
    zIndex: 1,
  },

  contentPageTitleWrapper: {
    position: "absolute",
    top: 50,
    left: 0,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 3,
  },

  contentPageTitle: {
    fontFamily: "robotoBold",
    textTransform: "uppercase",
    fontSize: 40,
  },

  contentPageSidePanel: {
    width: 70,
    height: "100%",
    backgroundColor: "#ee7727",
    flexDirection: "column",
  },

  contentPageSidePanelWhite: {
    width: "100%",
    height: 50,
    backgroundColor: "#efefef",
    marginTop: 50,
  },

  contentPageSidePanelInnerWrapper: {
    marginTop: 30,
  },

  contentPageSIdePanelLink: {
    width: 50,
    marginTop: 2,
    marginBottom: 22,
    alignSelf: "center",
  },

  contentPageSidePanelImage: {
    height: 50,
    width: 50,
  },

  // Main panel

  contentPageMainPanel: {
    flex: 1,
    marginTop: 100,
    padding: 30,
    flexDirection: "column",
  },

  contentPageMainPanelInnerWrapper: {
    width: "100%",
    flexDirection: "column",
    justifyContent: "center",
    marginBottom: 20,
    height: 54,
  },

  contentPageMainPanelTopRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottom: "1pt dashed #000",
    paddingBottom: 2,
  },

  contentPageMainPanelCategoryTitle: {
    fontFamily: "robotoBold",
    fontSize: 14,
    letterSpacing: 0.3,
    color: "#000",
    textDecorationColor: "#fff",
  },

  contentPageMainPanelCategoryPage: {
    fontFamily: "robotoBold",
    fontSize: 14,
    color: "#000",
    textDecorationColor: "#fff",
  },

  contentPageMainPanelCategoryDescription: {
    fontFamily: "robotoMedium",
    fontSize: 12,
    textAlign: "justify",
    marginTop: 5,
  },

  // About us page

  companyPage: {
    flex: 1,
    position: "relative",
    zIndex: 2,
  },

  companyPageTextWrapper: {
    flex: 1,
    paddingTop: 110,
    paddingLeft: 30,
    paddingRight: 30,
    justifyContent: "space-between",
  },

  companyPageText: {
    fontFamily: "robotoBold",
    fontSize: 14,
    textAlign: "justify",
    textIndent: 30,
    marginTop: 15,
  },

  companyPageLinkWrapper: {
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  companyPageLinkText: {
    fontFamily: "robotoBold",
    fontSize: 16,
    textAlign: "center",
    textTransform: "uppercase",
    color: "#000",
    letterSpacing: 2,
    textDecorationColor: "#fff",
  },

  fullPageBackground: {
    position: "absolute",
    width: 595,
    height: 842,
    top: 0,
    left: 0,
    zIndex: 1,
  },

  // Products page

  productPage: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#efefef",
  },

  // Side panel

  productPageSidePanel: {
    width: 70,
    backgroundColor: "#ee7727",
    flexDirection: "column",
    justifyContent: "space-evenly",
  },

  productPageSidePanelWrapper: {
    paddingTop: 10,
    paddingBottom: 10,
    width: "100%",
  },

  White: {
    backgroundColor: "#efefef",
  },

  productPageSidePanelLink: {
    width: 50,
    alignSelf: "center",
  },

  productPageSidePanelImage: {
    height: 50,
    width: 50,
  },

  // Main panel with products

  productPageMainPanel: {
    flex: 1,
    padding: 10,
    flexDirection: "column",
    justifyContent: "space-between",
  },

  productPageMainPanelTopContainer: {
    width: "100%",
    textAlign: "center",
  },

  productPageMainPanelTopText: {
    fontFamily: "robotoBold",
    fontSize: 15,
    textTransform: "uppercase",
  },

  productPageMainPanelTopBorder: {
    width: "100%",
    height: 2,
    backgroundColor: "#000",
    marginTop: 5,
  },

  // Products

  productPageMainPanelProductContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
  },

  singleProductContainer: {
    width: 90,
    margin: 4,
    flexDirection: "column",
    alignItems: "center",
    paddingBottom: 3,
    backgroundColor: "#fee",
  },

  singleProductContainerNormal: {
    marginTop: 6,
    marginBottom: 6,
  },

  singleProductContainerLarge: {
    marginTop: 6,
    marginBottom: 6,
  },

  // Product picture and name

  productTopWrapper: {
    width: "100%",
    flexGrow: 1,
    alignItems: "center",
  },

  productImageWrapper: {
    width: "100%",
    position: "relative",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  productImage: {
    width: 60,
    height: 60,
    marginTop: 2,
    marginBottom: 2,
  },

  productNameOuterWrapper: {
    width: "100%",
    flexGrow: 1,
    justifyContent: "center",
  },

  productNameWrapper: {
    width: "100%",
    minHeight: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EE7F44",
    marginBottom: 2,
    padding: 2,
  },

  productName: {
    width: "98%",
    fontFamily: "robotoBold",
    textAlign: "center",
    textTransform: "uppercase",
  },

  productNameNormal: {
    fontSize: 10,
  },

  productNameMedium: {
    fontSize: 8,
  },

  productNameSmall: {
    fontSize: 7,
  },

  // Barcode

  barcodeContainer: {
    width: "95%",
    paddingTop: 3,
    backgroundColor: "#fee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 2,
  },

  barcodeImage: {
    width: "95%",
  },

  barcodeTextContainer: {
    width: "95%",
  },

  barcodeText: {
    fontSize: 10,
    textAlign: "center",
    paddingBottom: 3,
  },

  // Product properties

  productBottomWrapper: {
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
  },

  productDetailsRowWrapper: {
    width: "100%",
    flexDirection: "row",
    paddingTop: 2,
    paddingBottom: 2,
  },

  productDetailsBorder: {
    width: "100%",
    height: 1,
    backgroundColor: "#000",
  },

  productDetailsLeftColumn: {
    width: "30%",
    alignItems: "center",
    justifyContent: "center",
  },

  productDetails: {
    fontFamily: "robotoMedium",
    fontSize: 9,
  },

  productDetailsSmaller: {
    fontFamily: "robotoMedium",
    fontSize: 8,
  },

  productDiameterImage: {
    width: 10,
    height: 10,
    marginRight: 2,
  },

  productSizeImage: {
    width: 12,
    height: 10,
    marginRight: 2,
  },

  productHeightImage: {
    width: 11,
    height: 10,
    marginRight: 2,
  },

  productTemperatureImage: {
    width: 14,
    height: 9,
    marginRight: 2,
  },

  productQuantityImage: {
    width: 12,
    height: 9,
    marginRight: 2,
  },

  productDetailsRightColumn: {
    width: "70%",
    alignItems: "center",
    justifyContent: "center",
  },

  // Footer

  productPageFooter: {
    borderTop: "1pt solid #ddd",
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: 5,
  },

  footerText: {
    fontSize: 10,
  },

  footerTextSeparator: {
    marginLeft: 1,
    marginRight: 1,
  },
});
