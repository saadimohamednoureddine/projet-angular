import { AfterViewInit, Component } from '@angular/core';

declare var google: any;

@Component({
  selector: 'app-index',
  template: `<div id="map" style="height:100vh;width:100%"></div>`
})
export class IndexComponent implements AfterViewInit {
  ngAfterViewInit() {
    const map = new google.maps.Map(document.getElementById("map"), {
      center: { lat: 36.8, lng: 10.17 },
      zoom: 10
    });
  }
}

