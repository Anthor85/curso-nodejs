import express, { Router } from "express";
import compression from "compression";
import path from "path";
import http from "http";

interface Options {
  PORT: number;
  PUBLIC_PATH: string;
  routes: Router;
}

export class Server {
  public readonly app = express();
  private serverListener?: http.Server;
  private readonly port: number;
  private readonly publicPath: string;
  private readonly routes: Router;

  constructor(options: Options) {
    this.port = options.PORT;
    this.publicPath = options.PUBLIC_PATH;
    this.routes = options.routes;
  }

  async start() {
    //Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(compression());

    //Public Folder
    this.app.use(express.static(this.publicPath));

    //Routes
    this.app.use("/", this.routes);

    // SPA
    this.app.get("/{*splat}", (req, res) => {
      const indexPath = path.join(
        __dirname,
        "../../",
        this.publicPath,
        "index.html",
      );
      res.sendFile(indexPath);
    });

    this.serverListener = this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }

  public close() {
    this.serverListener?.close();
  }
}
