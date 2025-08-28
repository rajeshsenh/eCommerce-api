import express, { Application } from 'express';

const app: Application = express();

// middleware
app.use(express.json());

// routers
app.use('/api/v1', () => {});

app.use('/health', (res, _) => {
    res.write('working fine')
})

export default app;
