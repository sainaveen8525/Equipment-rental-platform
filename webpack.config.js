import path from "node:path";
import { fileURLToPath } from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";

const directory = path.dirname(fileURLToPath(import.meta.url));

export default {
  entry: "./src/main.jsx",
  output: {
    path: path.resolve(directory, "dist"),
    filename: "assets/[name].[contenthash].js",
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              ["@babel/preset-env", { targets: "> 0.25%, not dead" }],
              ["@babel/preset-react", { runtime: "automatic",development: false }],
            ],
          },
        },
      },
      { test: /\.css$/, use: ["style-loader", "css-loader"] },
      { test: /\.(png|jpe?g|gif|svg|webp)$/i, type: "asset/resource" },
    ],
  },
  resolve: { extensions: [".js", ".jsx"] },
  plugins: [new HtmlWebpackPlugin({ template: "./index.html" })],
  devServer: {
    host: "0.0.0.0",
    port: 5173,
    historyApiFallback: true,
    proxy: [{ context: ["/api"], target: "http://localhost:5000" }],
  },
};
