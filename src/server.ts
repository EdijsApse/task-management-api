import express from 'express';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import openAPIConfig from './docs/config';
import routes from './routes';
import ErrorHandler from './middleware/errorHandler';

const app = express();
const port = 3000;

app.use(helmet());
app.use(express.json());

app.use('/api/v1', routes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openAPIConfig));

app.use(ErrorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
