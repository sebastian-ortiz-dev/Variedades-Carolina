package cron

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"time"
	"variedades_carolina/src/currency/services"

	"github.com/go-co-op/gocron/v2"
)

func client() *http.Client {
	httpClient := &http.Client{
		Timeout: 10 * time.Second,
	}
	return httpClient
}

func JobRate() (gocron.Scheduler, error){
	local, err := time.LoadLocation("America/Caracas")
	if err != nil {
		return nil, err
	}

	s, err := gocron.NewScheduler(gocron.WithLocation(local))
	if err != nil {
		return nil, fmt.Errorf("Error al iniciar el job")
	}

	_, err = s.NewJob(gocron.DailyJob(1, gocron.NewAtTimes(gocron.NewAtTime(0, 5, 0), gocron.NewAtTime(13, 0, 0))), 
				gocron.NewTask(func() {
					ctx, cancel := context.WithTimeout(context.Background(), 60 * time.Second)
					defer cancel()

					_, err := services.CreateRate(ctx, client())
					if err != nil{
						log.Println(err)
						return 
					}
					log.Println("Tasa actualizada con exito.")
				}),
				gocron.WithSingletonMode(gocron.LimitModeReschedule),
			)

	if err != nil{
		return nil, err
	}

	s.Start()
	return s, nil
}