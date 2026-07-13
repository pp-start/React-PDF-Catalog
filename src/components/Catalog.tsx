import React, { useState, useEffect, useMemo } from "react";
import { Axios } from "./Axios";

// CSS of PDF

import { styles } from "./Style";

// Fonts

import robotoBold from "../fonts/roboto_bold.ttf";
import robotoMedium from "../fonts/roboto_medium.ttf";
import robotoMonoItalic from "../fonts/roboto_mono_italic.ttf";

// Images

import Logo from "../images/logo.png";
import FrontPage from "../images/front_page.jpg";
import CompanyPage from "../images/company_page.jpg";

// PDF

import {
  PDFDownloadLink,
  Font,
  Page,
  Text,
  View,
  Document,
  Image,
  Link,
} from "@react-pdf/renderer";
import JsBarcode from "jsbarcode";

export default function Catalog() {
  type Category = {
    id: number;
    categoryId: string;
    categoryName: string;
    categoryDescription: string;
  };

  type Product = {
    id: number;
    categoryId: string;
    subcategoryId: string;
    productId: string;
    productName: string;
    productNumber: string;
    diameter: number;
    size: number;
    height: number;
    temperatureResistance: number;
    quantity: number;
    batch: number;
    barcode: string;
    categoryName?: string;
    subcategoryName?: string;
  };

  type Subcategory = {
    id: number;
    subcategoryId: string;
    subcategoryName: string;
  };

  type APIResponse = {
    dbData?: DBData;
    message?: string;
  };

  type DBData = {
    categories: Category[];
    products: Product[];
    subcategories: Subcategory[];
  };

  type Modal = {
    show: boolean;
    info: boolean;
  };

  type Organized = {
    categoryId: string;
    categoryName: string;
    categoryDescription: string;
    subcategories: OrganizedSubcategory[];
  };

  type OrganizedSubcategory = {
    subcategoryId: string;
    subcategoryName: string;
    items: Product[];
  };

  type Chunk = {
    items: Product[];
    propertiesNumber: number;
  };

  type SplitProduct = {
    allItems: Chunk[];
    categoryDescription: string;
    categoryIndex: number;
    categoryName: string;
    startPage?: number;
  };

  type GeneratedPDFProps = {
    splitProducts: SplitProduct[];
  };

  // Fonts

  Font.register({
    family: "robotoBold",
    src: robotoBold,
  });

  Font.register({
    family: "robotoMonoItalic",
    src: robotoMonoItalic,
  });

  Font.register({
    family: "robotoMedium",
    src: robotoMedium,
  });

  Font.registerHyphenationCallback((word) => [word]);

  // Current date

  const [currentYear, setCurrentYear] = useState<null | number>(null);

  useEffect(() => {
    const year: number = new Date().getFullYear();

    setCurrentYear(year);
  }, []);

  // Modal

  const [modalMessage, setModalMessage] = useState<string>("");

  const [modal, setModal] = useState<Modal>({
    show: false,
    info: false,
  });

  function closeModal(): void {
    setModal({
      show: false,
      info: false,
    });
  }

  // Downloading data

  const [receivedData, setReceivedData] = useState<null | DBData>(null);

  useEffect(() => {
    getData();

    function getData(): void {
      const requestType: string = "get catalog data";

      Axios.post("handler.php", { requestType }, { timeout: 5000 })
        .then(function (response) {
          const { data }: { data: APIResponse } = response;

          if (data.dbData) {
            const dbData: DBData = data.dbData;

            if (!dbData.products) {
              setModal({ show: true, info: true });

              setModalMessage("There are no products in database");
            } else {
              setReceivedData(dbData);
            }
          } else {
            setModal({ show: true, info: true });

            const message: string = data.message
              ? data.message
              : "There was an error during data download";

            setModalMessage(message);
          }
        })
        .catch((error) => {
          console.warn(error);

          setModal({ show: true, info: true });

          setModalMessage("There was an error during data download");
        });
    }
  }, []);

  const [productList, setProductsList] = useState<Organized[]>([]);

  useEffect(() => {
    if (receivedData) {
      const products: Product[] = receivedData.products
        ? receivedData.products
        : [];

      const categories: Category[] = receivedData.categories
        ? receivedData.categories
        : [];

      const subcategories: Subcategory[] = receivedData.subcategories
        ? receivedData.subcategories
        : [];

      products.forEach((product) => {
        const categoryId: string = product.categoryId;

        const subcategoryId: string = product.subcategoryId;

        const categoryMatch: Category | undefined = categories.find(
          (item) => item.categoryId === categoryId,
        );

        if (categoryMatch) {
          product.categoryName = categoryMatch.categoryName;
        }

        const subcategoryMatch: Subcategory | undefined = subcategories.find(
          (item) => item.subcategoryId === subcategoryId,
        );

        if (subcategoryMatch) {
          product.subcategoryName = subcategoryMatch.subcategoryName;
        }
      });

      const organized = products.reduce<Organized[]>((acc, item) => {
        // Main categories

        const categoryId: string = item.categoryId;

        const categoryName: string = item.categoryName ?? "-";

        let categoryObject: Organized | undefined = acc.find(
          (obj) => obj.categoryId === categoryId,
        );

        const categoryData: Category | undefined = categories.find(
          (obj) => obj.categoryId === categoryId,
        );

        const categoryDescription: string = categoryData
          ? categoryData.categoryDescription
          : "";

        if (!categoryObject) {
          categoryObject = {
            categoryId: categoryId,
            categoryName: categoryName,
            categoryDescription: categoryDescription,
            subcategories: [],
          };

          acc.push(categoryObject);
        }

        const mainIndex: number = acc.findIndex(
          (obj) => obj.categoryId === categoryId,
        );

        // Subcategories

        const subcategoryId: string = item.subcategoryId;

        const subcategoryName: string = item.subcategoryName ?? "-";

        const subcategories: OrganizedSubcategory[] =
          categoryObject.subcategories;

        let subcategoryObject: OrganizedSubcategory | undefined =
          subcategories.find((obj) => obj.subcategoryId === subcategoryId);

        if (!subcategoryObject) {
          subcategoryObject = {
            subcategoryId: subcategoryId,
            subcategoryName: subcategoryName,
            items: [],
          };

          acc[mainIndex].subcategories.push(subcategoryObject);
        }

        // Products

        const subIndex: number = acc[mainIndex].subcategories.findIndex(
          (obj) => obj.subcategoryId === subcategoryId,
        );

        acc[mainIndex].subcategories[subIndex].items.push(item);

        return acc;
      }, []);

      organized.sort((a, b) => a.categoryId.localeCompare(b.categoryId));

      organized.forEach((item) => {
        item.subcategories.sort((a, b) =>
          a.subcategoryId.localeCompare(b.subcategoryId),
        );

        item.subcategories.forEach((obj) => {
          obj.items.sort((a, b) => a.productName.localeCompare(b.productName));
        });
      });

      setProductsList(organized);
    }
  }, [receivedData]);

  const [splitProducts, setSplitProducts] = useState<SplitProduct[]>([]);

  useEffect(() => {
    if (productList.length > 0) {
      const products: Organized[] = [...productList];

      const output: SplitProduct[] = [];

      const properties: (keyof Product)[] = [
        "productNumber",
        "diameter",
        "size",
        "height",
        "temperatureResistance",
        "quantity",
      ];

      products.forEach((list) => {
        const subcategories: OrganizedSubcategory[] = list.subcategories;

        const allItems: Product[] = subcategories.flatMap((item) => item.items);

        const chunked: Chunk[] = groupItems(allItems);

        const categoryIndex: number = parseInt(list.categoryId.slice(-1));

        const obj: SplitProduct = {
          categoryIndex: categoryIndex,
          categoryName: list.categoryName,
          categoryDescription: list.categoryDescription,
          allItems: chunked,
        };

        output.push(obj);
      });

      let pages: number = 3;

      const sortedOutput: SplitProduct[] = output.sort(
        (a, b) => a.categoryIndex - b.categoryIndex,
      );

      sortedOutput.forEach((list) => {
        pages++;

        const currentPages: number = list.allItems.length - 1;

        list.startPage = pages;

        pages += currentPages;
      });

      const lastItemIndex: number = sortedOutput.length - 1;

      const lastItem: SplitProduct = sortedOutput[lastItemIndex];

      const totalPages: number =
        lastItem.startPage! + lastItem.allItems.length - 1;

      setTotalPages(totalPages);

      setSplitProducts(sortedOutput);

      function groupItems(allItems: Product[]): Chunk[] {
        const chunks: Chunk[] = [];

        let index: number = 0;

        while (index < allItems.length) {
          let count: number = 0;

          let chunkSize: number = 25;

          let notNullPropsCount: number = 0;

          for (let i = index; i < allItems.length; i++) {
            const nonNullProps: number = properties.filter(
              (prop) => allItems[i][prop] !== null,
            ).length;

            if (nonNullProps > notNullPropsCount)
              notNullPropsCount = nonNullProps;

            if (notNullPropsCount === 2 || notNullPropsCount === 3)
              chunkSize = 20;
            else if (notNullPropsCount >= 4) chunkSize = 15;

            count++;

            if (count >= chunkSize) break;
          }

          chunks.push({
            items: allItems.slice(index, index + chunkSize),
            propertiesNumber: notNullPropsCount,
          });

          index += chunkSize;
        }

        return chunks;
      }
    }
  }, [productList]);

  // Page numbers

  const [totalPages, setTotalPages] = useState<number>(-1);

  let pageNumber: number = 0;

  function getPageNumber(): string {
    pageNumber++;

    if (pageNumber === totalPages) {
      pageNumber = 0;

      return "page_" + totalPages;
    }

    return "page_" + pageNumber;
  }

  // PDF document

  const GeneratedPDF: React.FC<GeneratedPDFProps> = ({ splitProducts }) => (
    <Document>
      {/* Front page */}
      <Page style={styles.page} id={`${getPageNumber()}`}>
        <Image style={styles.fullPageImage} src={FrontPage} />
      </Page>
      {/* Contents */}
      <Page style={styles.page} id={`${getPageNumber()}`}>
        <View style={styles.contentsPageWrapper}>
          <View style={styles.contentPageTitleWrapper}>
            <Text style={styles.contentPageTitle}>Contents</Text>
          </View>
          <View style={styles.contentPageSidePanel}>
            <View style={styles.contentPageSidePanelWhite}></View>
            <View style={styles.contentPageSidePanelInnerWrapper}>
              {splitProducts.map((obj, index) => (
                <View key={index}>
                  <Link
                    style={styles.contentPageSIdePanelLink}
                    src={"#page_" + obj.startPage}
                  >
                    <Image
                      style={styles.contentPageSidePanelImage}
                      src={
                        "/images/category_icon_" + obj.categoryIndex + ".png"
                      }
                    />
                  </Link>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.contentPageMainPanel}>
            {splitProducts.map((obj, index) => (
              <View style={styles.contentPageMainPanelInnerWrapper} key={index}>
                <Link src={"#page_" + obj.startPage}>
                  <View style={styles.contentPageMainPanelTopRow}>
                    <Text style={styles.contentPageMainPanelCategoryTitle}>
                      {obj.categoryName}
                    </Text>
                    <Text style={styles.contentPageMainPanelCategoryPage}>
                      {obj.startPage}
                    </Text>
                  </View>
                </Link>
                <Text style={styles.contentPageMainPanelCategoryDescription}>
                  {obj.categoryDescription}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
      {/* About company */}
      <Page style={styles.page} id={`${getPageNumber()}`}>
        <View style={styles.companyPage}>
          <View style={styles.companyPageTextWrapper}>
            <View>
              <Text style={styles.companyPageText}>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </Text>
              <Text style={styles.companyPageText}>
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College in Virginia, looked up
                one of the more obscure Latin words, consectetur, from a Lorem
                Ipsum passage, and going through the cites of the word in
                classical literature, discovered the undoubtable source. Lorem
                Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus
                Bonorum et Malorum".
              </Text>
              <Text style={styles.companyPageText}>
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more-or-less
                normal distribution of letters, as opposed to using 'Content
                here, content here',{" "}
              </Text>
            </View>

            <View style={styles.companyPageLinkWrapper}>
              <Link src={"https://company-website.com/"}>
                <Text style={styles.companyPageLinkText}>
                  www.company-website.com
                </Text>
              </Link>
            </View>
          </View>
          <Image style={styles.fullPageBackground} src={CompanyPage} />
        </View>
      </Page>
      {/* Products*/}
      {splitProducts.map((obj, i) => (
        <React.Fragment key={i}>
          {obj.allItems.map((item, ix) => (
            <Page style={styles.productPage} id={`${getPageNumber()}`} key={ix}>
              <View style={styles.productPageSidePanel}>
                {splitProducts.map((category, n) => (
                  <View
                    key={n}
                    style={
                      n === i
                        ? [styles.productPageSidePanelWrapper, styles.White]
                        : styles.productPageSidePanelWrapper
                    }
                  >
                    <Link
                      style={styles.productPageSidePanelLink}
                      src={"#page_" + category.startPage}
                    >
                      <Image
                        style={styles.productPageSidePanelImage}
                        src={
                          "/images/category_icon_" +
                          category.categoryIndex +
                          ".png"
                        }
                      />
                    </Link>
                  </View>
                ))}
              </View>
              <View style={styles.productPageMainPanel}>
                <View style={styles.productPageMainPanelTopContainer}>
                  <Text style={styles.productPageMainPanelTopText}>
                    {obj.categoryName}
                  </Text>
                  <View style={styles.productPageMainPanelTopBorder}></View>
                </View>
                <View style={styles.productPageMainPanelProductContainer}>
                  {item.items.map((product, index) => (
                    <View
                      key={index}
                      style={[
                        styles.singleProductContainer,
                        { marginTop: getMargin(item.propertiesNumber) },
                        { marginBottom: getMargin(item.propertiesNumber) },
                      ]}
                    >
                      <View style={styles.productTopWrapper}>
                        <View style={styles.productImageWrapper}>
                          <Image
                            style={styles.productImage}
                            src={"/images/" + product.categoryId + "_dummy.png"}
                          />
                        </View>
                        <View style={styles.productNameOuterWrapper}>
                          <View style={styles.productNameWrapper}>
                            <Text
                              style={[
                                styles.productName,
                                product.productName.length < 30
                                  ? styles.productNameNormal
                                  : product.productName.length < 40
                                    ? styles.productNameMedium
                                    : styles.productNameSmall,
                              ]}
                            >
                              {product.productName}
                            </Text>
                          </View>
                        </View>
                        <View style={styles.barcodeContainer}>
                          <Image
                            style={styles.barcodeImage}
                            src={createPNG(product.barcode)}
                          />
                          <View style={styles.barcodeTextContainer}>
                            <Text style={styles.barcodeText}>
                              {product.barcode}
                            </Text>
                          </View>
                        </View>
                      </View>
                      <View
                        style={[
                          styles.productBottomWrapper,
                          { minHeight: getMinHeight(item.propertiesNumber) },
                        ]}
                      >
                        {product.productNumber && (
                          <View style={styles.productDetailsRowWrapper}>
                            <View style={styles.productDetailsLeftColumn}>
                              <Text style={styles.productDetails}>Art.</Text>
                            </View>
                            <View style={styles.productDetailsRightColumn}>
                              <Text style={styles.productDetails}>
                                {product.productNumber
                                  ? product.productNumber
                                  : "-"}
                              </Text>
                            </View>
                          </View>
                        )}
                        {product.productNumber && (
                          <View style={styles.productDetailsBorder}></View>
                        )}
                        {product.diameter && (
                          <View style={styles.productDetailsRowWrapper}>
                            <View style={styles.productDetailsLeftColumn}>
                              <Image
                                style={styles.productDiameterImage}
                                src={"/images/icon_diameter.png"}
                              />
                            </View>
                            <View style={styles.productDetailsRightColumn}>
                              <Text style={styles.productDetails}>
                                {product.diameter
                                  ? product.diameter + " mm"
                                  : "-"}
                              </Text>
                            </View>
                          </View>
                        )}
                        {product.diameter && (
                          <View style={styles.productDetailsBorder}></View>
                        )}
                        {product.size && (
                          <View style={styles.productDetailsRowWrapper}>
                            <View style={styles.productDetailsLeftColumn}>
                              <Image
                                style={styles.productSizeImage}
                                src={"/images/icon_size.png"}
                              />
                            </View>
                            <View style={styles.productDetailsRightColumn}>
                              <Text style={styles.productDetails}>
                                {product.size ? product.size + " mm" : "-"}
                              </Text>
                            </View>
                          </View>
                        )}
                        {product.size && (
                          <View style={styles.productDetailsBorder}></View>
                        )}
                        {product.height && (
                          <View style={styles.productDetailsRowWrapper}>
                            <View style={styles.productDetailsLeftColumn}>
                              <Image
                                style={styles.productHeightImage}
                                src={"/images/icon_height.png"}
                              />
                            </View>
                            <View style={styles.productDetailsRightColumn}>
                              <Text style={styles.productDetails}>
                                {product.height ? product.height + " mm" : "-"}
                              </Text>
                            </View>
                          </View>
                        )}
                        {product.height && (
                          <View style={styles.productDetailsBorder}></View>
                        )}
                        {product.temperatureResistance !== null && (
                          <View style={styles.productDetailsRowWrapper}>
                            <View style={styles.productDetailsLeftColumn}>
                              <Image
                                style={styles.productTemperatureImage}
                                src={"/images/icon_temperature.png"}
                              />
                            </View>
                            <View style={styles.productDetailsRightColumn}>
                              <Text style={styles.productDetails}>
                                {product.temperatureResistance === 1
                                  ? "YES"
                                  : "NO"}
                              </Text>
                            </View>
                          </View>
                        )}
                        {product.temperatureResistance !== null && (
                          <View style={styles.productDetailsBorder}></View>
                        )}
                        {product.quantity && (
                          <View style={styles.productDetailsRowWrapper}>
                            <View style={styles.productDetailsLeftColumn}>
                              <Image
                                style={styles.productQuantityImage}
                                src={"/images/icon_quantity.png"}
                              />
                            </View>
                            <View style={styles.productDetailsRightColumn}>
                              <Text
                                style={
                                  (product.quantity ?? 0) +
                                    (product.batch ?? 0) <=
                                  5
                                    ? styles.productDetails
                                    : styles.productDetailsSmaller
                                }
                              >
                                {product.quantity +
                                  " pcs" +
                                  (product.batch
                                    ? "/" + product.batch + " set"
                                    : "")}
                              </Text>
                            </View>
                          </View>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
                <View style={styles.productPageFooter}>
                  <Text
                    style={styles.footerText}
                    render={({ pageNumber }) =>
                      `Product catalog - page ${pageNumber}`
                    }
                    fixed
                  />
                  <Text style={[styles.footerText, styles.footerTextSeparator]}>
                    /
                  </Text>
                  <Text
                    style={styles.footerText}
                    render={({ totalPages }) => `${totalPages}`}
                    fixed
                  />
                </View>
              </View>
            </Page>
          ))}
        </React.Fragment>
      ))}
    </Document>
  );

  const getMinHeight = (count: number): number => {
    const height = count * 15.3;

    return height;
  };

  const getMargin = (count: number): number => {
    let margin: number;

    switch (count) {
      case 1:
        margin = 3;

        break;

      case 2:
        margin = 14;

        break;

      case 3:
        margin = 7;

        break;

      case 4:
        margin = 30;

        break;

      case 5:
        margin = 23;

        break;

      case 6:
        margin = 15;

        break;

      default:
        margin = 5;
    }

    return margin;
  };

  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    if (splitProducts.length > 0) {
      setReady(true);
    }
  }, [splitProducts]);

  function createPNG(barcodeValue: string): string {
    const canvas: HTMLCanvasElement = document.createElement("canvas");

    JsBarcode(canvas, barcodeValue, {
      format: "EAN13",
      width: 2,
      height: 25,
      margin: 0,
      displayValue: false,
    });

    return canvas.toDataURL("image/png");
  }

  const pdfProps = useMemo(
    () => ({ splitProducts, currentYear }),
    [splitProducts, currentYear],
  );

  return (
    <div id="app-outer-container">
      <div className="app-outer-wrapper">
        <img alt="logo" src={Logo} className="logo-image"></img>
        {ready && (
          <PDFDownloadLink
            document={<GeneratedPDF {...pdfProps} />}
            fileName={"Company - catalog " + currentYear + ".pdf"}
          >
            {({ loading }) => (
              <div>
                {loading && (
                  <div className="container">
                    <div className="progress progress-striped">
                      <div className="progress-bar"></div>
                    </div>
                  </div>
                )}
                {!loading && (
                  <div id="button-container">
                    <button className="button-download">Download</button>
                  </div>
                )}
              </div>
            )}
          </PDFDownloadLink>
        )}
      </div>
      {modal.show && (
        <div className="modal-overlay" onClick={() => closeModal()}>
          {/* Informacje */}
          {modal.info && (
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="modal-title">Information</h2>
              </div>
              <div className="modal-body">
                {modalMessage && (
                  <div className="modal-info-wrapper">
                    <p className="modal-info-text modal-success-text">
                      {modalMessage}
                    </p>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <div className="modal-buttons-wrapper">
                  {modalMessage && (
                    <button
                      className="user-top-panel-button"
                      onClick={() => closeModal()}
                    >
                      OK
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
