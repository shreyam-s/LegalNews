import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      page: 1,
      totalResults: 0,
    };
  }

  async componentDidMount() {
    this.updateNews();
  }

  async updateNews() {
    this.props.setProgress(10);

    let url = `https://newsapi.org/v2/top-headlines?category=${
      this.props.category
    }&page=${this.state.page}&pageSize=${this.props.pageSize}&apiKey=${
      this.props.apiKey
    }${this.props.country ? `&country=${this.props.country}` : ""}`;

    this.setState({ loading: true });
    let data = await fetch(url);
    this.props.setProgress(40);
    let parsedData = await data.json();
    this.props.setProgress(70);

    this.setState({
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults || 0,
      loading: false,
    });

    this.props.setProgress(100);
  }

  fetchMoreData = async () => {
    let nextPage = this.state.page + 1;

    let url = `https://newsapi.org/v2/top-headlines?category=${
      this.props.category
    }&page=${nextPage}&pageSize=${this.props.pageSize}&apiKey=${
      this.props.apiKey
    }${this.props.country ? `&country=${this.props.country}` : ""}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: this.state.articles.concat(parsedData.articles || []),
      totalResults: parsedData.totalResults || this.state.totalResults,
      page: nextPage,
    });
  };

  render() {
    const { articles, loading, totalResults } = this.state;

    return (
      <div className="container my-3">
        <h1
          className="text-center mb-4"
          style={{ margin: "35px 0px", marginTop: "90px" }}
        >
          DailyNews - Top Headlines
        </h1>

        {loading && <Spinner />}

        {!loading && articles.length === 0 && (
          <p className="text-center mt-3">
            <b>No news available for this category.</b>
          </p>
        )}

        {articles.length > 0 && (
          <InfiniteScroll
            dataLength={articles.length}
            next={this.fetchMoreData}
            hasMore={articles.length < totalResults}
            loader={<Spinner />}
            endMessage={
              <p className="text-center mt-3">
                <b>No more news to load</b>
              </p>
            }
          >
            <div className="row">
              {articles.map((element) => (
                <div className="col-md-4 mb-3" key={element.url}>
                  <NewsItem
                    title={element.title}
                    description={element.description}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source?.name}
                  />
                </div>
              ))}
            </div>
          </InfiniteScroll>
        )}
      </div>
    );
  }
}

export default News;
